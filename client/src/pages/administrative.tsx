import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Globe, Loader2, Lock, Users } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface SeriesPoint {
  label: string;
  count: number;
}

interface AnalyticsResponse {
  stats: {
    allVisits: number;
    uniqueVisitors: number;
    last24Hours: number;
    today: number;
    lastWeek: number;
    lastMonth: number;
    allTime: number;
  };
  series: {
    last24Hours: SeriesPoint[];
    lastWeek: SeriesPoint[];
    lastMonth: SeriesPoint[];
    allTime: SeriesPoint[];
  };
  geography: {
    countries: { country: string; count: number }[];
    cities: { city: string; region: string | null; country: string; count: number }[];
  };
  visits: {
    id: number;
    ip: string | null;
    path: string | null;
    country: string | null;
    region: string | null;
    city: string | null;
    email: string | null;
    visitedAt: string;
  }[];
  googleLogins: { id: number; email: string | null; visitedAt: string }[];
}

const STAT_CARDS = [
  { key: "last24Hours", label: "Last 24 Hours" },
  { key: "today", label: "Today" },
  { key: "lastWeek", label: "Last Week" },
  { key: "lastMonth", label: "Last Month" },
  { key: "allTime", label: "All Time" },
] as const;

const CHART_PERIODS = [
  { key: "last24Hours", label: "Last 24 Hours" },
  { key: "lastWeek", label: "Last Week" },
  { key: "lastMonth", label: "Last Month" },
  { key: "allTime", label: "All Time" },
] as const;

function VisitChart({ data }: { data: SeriesPoint[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
          <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="count" name="Visits" fill="hsl(221, 83%, 53%)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function locationLabel(v: { country: string | null; region: string | null; city: string | null }) {
  const parts = [v.city, v.region, v.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "Unknown";
}

export default function Administrative() {
  const queryClient = useQueryClient();
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const { data: unlockStatus, isLoading: unlockLoading } = useQuery<{ unlocked: boolean }>({
    queryKey: ["/api/admin/unlock-status"],
    retry: false,
  });

  const unlockMutation = useMutation({
    mutationFn: async (pw: string) => {
      const res = await fetch("/api/admin/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (!res.ok) throw new Error("Incorrect password");
      return res.json();
    },
    onSuccess: () => {
      setPasswordError("");
      queryClient.invalidateQueries({ queryKey: ["/api/admin/unlock-status"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
    },
    onError: () => {
      setPasswordError("Incorrect password. Please try again.");
    },
  });

  const unlocked = !!unlockStatus?.unlocked;

  const { data, isLoading } = useQuery<AnalyticsResponse>({
    queryKey: ["/api/admin/analytics"],
    retry: false,
    enabled: unlocked,
  });

  if (unlockLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-admin" />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="max-w-sm w-full space-y-6 text-center">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-primary/10">
              <Lock className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold" data-testid="text-admin-lock-title">
            Administrative
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter the password to view visitor analytics.
          </p>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (password) unlockMutation.mutate(password);
            }}
          >
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              data-testid="input-admin-password"
            />
            {passwordError && (
              <p className="text-sm text-destructive" data-testid="text-password-error">
                {passwordError}
              </p>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={unlockMutation.isPending || !password}
              data-testid="button-admin-unlock"
            >
              {unlockMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Unlock"
              )}
            </Button>
          </form>
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="link-back-home">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to the book
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-analytics" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-10 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Users className="h-5 w-5 text-primary" />
            <h1 className="font-semibold text-lg" data-testid="text-admin-title">
              Administrative
            </h1>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm" data-testid="button-back-to-book">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to the book
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Headline stats */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Visits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-semibold" data-testid="stat-allVisits">
                {data.stats.allVisits.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All page visits</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Unique Visitors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-semibold" data-testid="stat-uniqueVisitors">
                {data.stats.uniqueVisitors.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Distinct IP addresses</p>
            </CardContent>
          </Card>
        </div>

        {/* Period stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {STAT_CARDS.map((p) => (
            <Card key={p.key}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {p.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold" data-testid={`stat-${p.key}`}>
                  {data.stats[p.key].toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Visits</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <Card>
          <CardHeader>
            <CardTitle>Visit Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="lastWeek">
              <TabsList className="flex-wrap h-auto">
                {CHART_PERIODS.map((p) => (
                  <TabsTrigger key={p.key} value={p.key} data-testid={`tab-${p.key}`}>
                    {p.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {CHART_PERIODS.map((p) => (
                <TabsContent key={p.key} value={p.key}>
                  <VisitChart data={data.series[p.key]} />
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Geography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-4 w-4" /> Visits by Country
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.geography.countries.length === 0 ? (
                <p className="text-muted-foreground text-sm">No visits recorded yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">Country</th>
                      <th className="py-2 font-medium text-right">Visits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.geography.countries.map((c) => (
                      <tr key={c.country} className="border-b border-border/50" data-testid={`row-country-${c.country}`}>
                        <td className="py-2 pr-4">{c.country}</td>
                        <td className="py-2 text-right">{c.count.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-4 w-4" /> Top Cities
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.geography.cities.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  No city-level data yet. (Local/private connections cannot be geolocated.)
                </p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">City</th>
                      <th className="py-2 pr-4 font-medium">Country</th>
                      <th className="py-2 font-medium text-right">Visits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.geography.cities.map((c, i) => (
                      <tr key={i} className="border-b border-border/50" data-testid={`row-city-${i}`}>
                        <td className="py-2 pr-4">{c.city}{c.region ? `, ${c.region}` : ""}</td>
                        <td className="py-2 pr-4">{c.country}</td>
                        <td className="py-2 text-right">{c.count.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* All visits */}
        <Card>
          <CardHeader>
            <CardTitle>All Visits</CardTitle>
            <p className="text-xs text-muted-foreground">
              {data.visits.length < data.stats.allVisits
                ? `Showing the most recent ${data.visits.length.toLocaleString()} of ${data.stats.allVisits.toLocaleString()} visits`
                : `${data.stats.allVisits.toLocaleString()} total visits`}
            </p>
          </CardHeader>
          <CardContent>
            {data.visits.length === 0 ? (
              <p className="text-muted-foreground text-sm" data-testid="text-no-visits">
                No visits recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto max-h-96 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">When</th>
                      <th className="py-2 pr-4 font-medium">IP</th>
                      <th className="py-2 pr-4 font-medium">Location</th>
                      <th className="py-2 pr-4 font-medium">Page</th>
                      <th className="py-2 font-medium">Signed-in Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.visits.map((v) => (
                      <tr key={v.id} className="border-b border-border/50" data-testid={`row-visit-${v.id}`}>
                        <td className="py-2 pr-4 text-muted-foreground whitespace-nowrap">
                          {new Date(v.visitedAt).toLocaleString("en-US", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </td>
                        <td className="py-2 pr-4 font-mono text-xs">{v.ip || "—"}</td>
                        <td className="py-2 pr-4">{locationLabel(v)}</td>
                        <td className="py-2 pr-4 font-mono text-xs">{v.path || "—"}</td>
                        <td className="py-2">{v.email || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Google login log */}
        <Card>
          <CardHeader>
            <CardTitle>Google Sign-Ins</CardTitle>
          </CardHeader>
          <CardContent>
            {data.googleLogins.length === 0 ? (
              <p className="text-muted-foreground text-sm">No Google logins recorded yet.</p>
            ) : (
              <div className="overflow-x-auto max-h-96 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">Gmail</th>
                      <th className="py-2 font-medium">When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.googleLogins.map((v) => (
                      <tr key={v.id} className="border-b border-border/50" data-testid={`row-login-${v.id}`}>
                        <td className="py-2 pr-4">{v.email || "(no email)"}</td>
                        <td className="py-2 text-muted-foreground">
                          {new Date(v.visitedAt).toLocaleString("en-US", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
