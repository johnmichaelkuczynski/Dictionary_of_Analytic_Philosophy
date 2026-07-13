import type { Express, Request, RequestHandler } from "express";
import geoip from "geoip-lite";
import { storage } from "./storage";

const ADMIN_PAGE_PASSWORD = "1234";

function getClientIp(req: Request): string | null {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || null;
}

function lookupGeo(ip: string | null): { country: string | null; region: string | null; city: string | null } {
  if (!ip) return { country: null, region: null, city: null };
  const cleaned = ip.replace(/^::ffff:/, "");
  const geo = geoip.lookup(cleaned);
  if (!geo) return { country: null, region: null, city: null };
  return {
    country: geo.country || null,
    region: geo.region || null,
    city: geo.city || null,
  };
}

// Records every page load (HTML navigation) with IP + geolocation.
export function pageVisitTracker(): RequestHandler {
  return (req, res, next) => {
    try {
      const isPageLoad =
        req.method === "GET" &&
        !req.path.startsWith("/api") &&
        !req.path.startsWith("/auth") &&
        !req.path.includes(".") &&
        (req.headers.accept || "").includes("text/html");

      if (isPageLoad) {
        const ip = getClientIp(req);
        const geo = lookupGeo(ip);
        const email = (req as any).isAuthenticated?.() && (req as any).user?.email
          ? (req as any).user.email
          : null;
        // Fire-and-forget: never slow down or break page serving
        storage.recordPageVisit({
          ip,
          path: req.path,
          userAgent: (req.headers["user-agent"] as string) || null,
          country: geo.country,
          region: geo.region,
          city: geo.city,
          email,
        }).catch((err) => console.error("Page visit tracking error:", err));
      }
    } catch (err) {
      console.error("Page visit tracking error:", err);
    }
    next();
  };
}

const requireAdminUnlock: RequestHandler = (req, res, next) => {
  if ((req.session as any)?.adminUnlocked) return next();
  res.status(403).json({ error: "Administrative password required" });
};

export function registerVisitAnalyticsRoutes(app: Express) {
  // Verify the Administrative page password
  app.post("/api/admin/unlock", (req, res) => {
    const { password } = req.body || {};
    if (password === ADMIN_PAGE_PASSWORD) {
      (req.session as any).adminUnlocked = true;
      req.session.save(() => res.json({ success: true }));
    } else {
      res.status(401).json({ success: false, error: "Incorrect password" });
    }
  });

  app.get("/api/admin/unlock-status", (req, res) => {
    res.json({ unlocked: !!(req.session as any)?.adminUnlocked });
  });

  // Full visitor analytics (password protected)
  app.get("/api/admin/analytics", requireAdminUnlock, async (_req, res) => {
    try {
      const now = Date.now();
      const HOUR = 60 * 60 * 1000;
      const DAY = 24 * HOUR;

      const [allData, recentVisits, googleLogins] = await Promise.all([
        storage.getAllPageVisitData(),
        storage.getPageVisits(5000),
        storage.getVisits(200),
      ]);

      const times = allData.map((v) => new Date(v.visitedAt).getTime());
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);

      const stats = {
        allVisits: allData.length,
        uniqueVisitors: new Set(allData.map((v) => v.ip || "unknown")).size,
        last24Hours: times.filter((t) => t >= now - DAY).length,
        today: times.filter((t) => t >= startOfToday.getTime()).length,
        lastWeek: times.filter((t) => t >= now - 7 * DAY).length,
        lastMonth: times.filter((t) => t >= now - 30 * DAY).length,
        allTime: allData.length,
      };

      const buildSeries = (start: number, bucketMs: number, buckets: number, labelFn: (d: Date) => string) => {
        const counts = new Array(buckets).fill(0);
        for (const t of times) {
          if (t >= start) {
            const idx = Math.min(Math.floor((t - start) / bucketMs), buckets - 1);
            counts[idx]++;
          }
        }
        return counts.map((count, i) => ({
          label: labelFn(new Date(start + i * bucketMs)),
          count,
        }));
      };

      const series = {
        last24Hours: buildSeries(now - DAY, HOUR, 24, (d) =>
          d.toLocaleTimeString("en-US", { hour: "numeric", hour12: true })),
        lastWeek: buildSeries(now - 7 * DAY, DAY, 7, (d) =>
          d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })),
        lastMonth: buildSeries(now - 30 * DAY, DAY, 30, (d) =>
          d.toLocaleDateString("en-US", { month: "short", day: "numeric" })),
        allTime: (() => {
          const earliest = times.length ? Math.min(...times) : now;
          const span = Math.max(now - earliest, DAY);
          const buckets = Math.min(24, Math.max(6, Math.ceil(span / (30 * DAY))));
          return buildSeries(earliest, span / buckets, buckets, (d) =>
            d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" }));
        })(),
      };

      // Geography breakdowns
      const countryCounts = new Map<string, number>();
      const cityCounts = new Map<string, { city: string; region: string | null; country: string; count: number }>();
      for (const v of allData) {
        const country = v.country || "Unknown";
        countryCounts.set(country, (countryCounts.get(country) || 0) + 1);
        if (v.city) {
          const key = `${v.city}|${v.region}|${v.country}`;
          const existing = cityCounts.get(key);
          if (existing) {
            existing.count++;
          } else {
            cityCounts.set(key, { city: v.city, region: v.region, country: v.country || "Unknown", count: 1 });
          }
        }
      }

      const geography = {
        countries: Array.from(countryCounts.entries())
          .map(([country, count]) => ({ country, count }))
          .sort((a, b) => b.count - a.count),
        cities: Array.from(cityCounts.values())
          .sort((a, b) => b.count - a.count)
          .slice(0, 30),
      };

      res.json({
        stats,
        series,
        geography,
        visits: recentVisits.map((v) => ({
          id: v.id,
          ip: v.ip,
          path: v.path,
          country: v.country,
          region: v.region,
          city: v.city,
          email: v.email,
          visitedAt: v.visitedAt,
        })),
        googleLogins: googleLogins.map((v) => ({
          id: v.id,
          email: v.email,
          visitedAt: v.visitedAt,
        })),
      });
    } catch (error) {
      console.error("Admin analytics error:", error);
      res.status(500).json({ error: "Failed to load analytics" });
    }
  });
}
