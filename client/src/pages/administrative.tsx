import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2, ShieldAlert, Users } from "lucide-react";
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

interface AdminVisitsResponse {
  stats: {
    allTime: number;
    last24Hours: number;
    lastWeek: number;
    lastMonth: number;
    lastYear: number;
  };
  series: {
    last24Hours: SeriesPoint[];
    lastWeek: SeriesPoint[];
    lastMonth: SeriesPoint[];
    lastYear: SeriesPoint[];
    allTime: SeriesPoint[];
  };
  visits: { id: number; email: string | null; visitedAt: string }[];
}

const PERIODS = [
  { key: "last24Hours", label: "Last Day" },
  { key: "lastWeek", label: "Last Week" },
  { key: "lastMonth", label: "Last Month" },
  { key: "lastYear", label: "Last Year" },
  { key: "allTime", label: "All Time" },
] as const;

function LoginChart({ data }: { data: SeriesPoint[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
          <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="count" name="Logins" fill="hsl(221, 83%, 53%)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Administrative() {
  const { data, isLoading, error } = useQuery<AdminVisitsResponse>({
    queryKey: ["/api/admin/visits"],
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-admin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center space-y-4">
          <ShieldAlert className="h-12 w-12 text-destructive mx-auto" />
          <h1 className="text-2xl font-semibold" data-testid="text-admin-denied">
            Not Authorized
          </h1>
          <p className="text-muted-foreground">
            This page is only available to the site administrator.
          </p>
          <Link href="/">
            <Button variant="outline" data-testid="link-back-home">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to the book
            </Button>
          </Link>
        </div>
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
        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {PERIODS.map((p) => (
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
                <p className="text-xs text-muted-foreground mt-1">Google logins</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Graphs */}
        <Card>
          <CardHeader>
            <CardTitle>Login Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="lastWeek">
              <TabsList className="flex-wrap h-auto">
                {PERIODS.map((p) => (
                  <TabsTrigger key={p.key} value={p.key} data-testid={`tab-${p.key}`}>
                    {p.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {PERIODS.map((p) => (
                <TabsContent key={p.key} value={p.key}>
                  <LoginChart data={data.series[p.key]} />
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Login log */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Logins</CardTitle>
          </CardHeader>
          <CardContent>
            {data.visits.length === 0 ? (
              <p className="text-muted-foreground text-sm" data-testid="text-no-visits">
                No Google logins recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">Gmail</th>
                      <th className="py-2 font-medium">When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.visits.map((v) => (
                      <tr key={v.id} className="border-b border-border/50" data-testid={`row-visit-${v.id}`}>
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
