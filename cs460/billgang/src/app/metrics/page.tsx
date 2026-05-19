"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMetrics } from "@/hooks/useMetrics";

const colors = ["#FF6B35", "#F7C59F", "#10B981", "#3B82F6", "#8B5CF6"];

export default function MetricsPage() {
  const { metrics, summary, loading } = useMetrics();
  const daily = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    return { date: key.slice(5), sessions: metrics.filter((m) => m.eventType === "room_created" && m.timestamp.toISOString().slice(0, 10) === key).length };
  });
  const events = ["room_created", "receipt_scanned", "ai_completed", "session_completed"].map((eventType) => ({
    eventType,
    value: metrics.filter((m) => m.eventType === eventType).length,
  }));
  const trend = metrics.filter((m) => m.durationMs).slice(0, 10).reverse().map((m, i) => ({ name: `#${i + 1}`, seconds: Math.round((m.durationMs ?? 0) / 100) / 10 }));

  function exportCsv() {
    const csv = ["eventType,roomCode,timestamp,durationMs,itemCount,memberCount,aiConfidence", ...metrics.map((m) => [m.eventType, m.roomCode, m.timestamp.toISOString(), m.durationMs ?? "", m.itemCount ?? "", m.memberCount ?? "", m.aiConfidence ?? ""].join(","))].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "billgang-metrics.csv";
    link.click();
  }

  return (
    <AppShell>
      <section className="mx-auto max-w-6xl space-y-5 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-3xl font-black">Metrics Dashboard</h1><p className="text-muted-foreground">System Validation สำหรับ CS460</p></div><Button variant="outline" onClick={exportCsv}><Download className="h-4 w-4" /> Export CSV</Button></div>
        {loading ? <LoadingSpinner /> : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[["Completed Sessions", summary.totalSessions], ["Avg Scan Time", `${summary.averageDurationSec}s`], ["Avg Items", summary.averageItems], ["Avg Members", summary.averageMembers]].map(([label, value]) => (
                <Card key={label}><CardContent className="p-5"><p className="text-sm text-muted-foreground">{label}</p><p className="text-3xl font-black text-primary">{value}</p></CardContent></Card>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              <Chart title="Usage 7 วันล่าสุด"><BarChart data={daily}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="sessions" fill="#FF6B35" /></BarChart></Chart>
              <Chart title="Scan Duration Trend"><LineChart data={trend}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="seconds" stroke="#10B981" strokeWidth={3} /></LineChart></Chart>
              <Chart title="Event Distribution"><PieChart><Pie data={events} dataKey="value" nameKey="eventType" outerRadius={82}>{events.map((_, i) => <Cell key={i} fill={colors[i]} />)}</Pie><Tooltip /></PieChart></Chart>
            </div>
            <Card><CardHeader><CardTitle>10 events ล่าสุด</CardTitle></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full text-sm"><tbody>{metrics.slice(0, 10).map((m) => <tr className="border-t" key={m.id ?? `${m.eventType}-${m.timestamp}`}><td className="p-2 font-semibold">{m.eventType}</td><td className="p-2">{m.roomCode}</td><td className="p-2">{m.timestamp.toLocaleString("th-TH")}</td><td className="p-2">{m.itemCount ? `${m.itemCount} items` : "-"}</td></tr>)}</tbody></table></div></CardContent></Card>
          </>
        )}
      </section>
    </AppShell>
  );
}

function Chart({ title, children }: { title: string; children: React.ReactElement }) {
  return <Card><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="h-72"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></CardContent></Card>;
}
