"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchMetrics } from "@/services/metricsService";
import type { MetricEvent } from "@/types/metrics";

export function useMetrics() {
  const [metrics, setMetrics] = useState<MetricEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics()
      .then(setMetrics)
      .catch((error) => console.error(JSON.stringify({ scope: "metrics", error: String(error) })))
      .finally(() => setLoading(false));
  }, []);

  const summary = useMemo(() => {
    const sessions = metrics.filter((metric) => metric.eventType === "session_completed");
    const scans = metrics.filter((metric) => metric.durationMs);
    const memberMetrics = metrics.filter((metric) => metric.memberCount);
    const itemMetrics = metrics.filter((metric) => metric.itemCount);
    return {
      totalSessions: sessions.length,
      averageDurationSec: scans.length ? Math.round(scans.reduce((sum, metric) => sum + (metric.durationMs ?? 0), 0) / scans.length / 100) / 10 : 0,
      averageItems: itemMetrics.length ? Math.round((itemMetrics.reduce((sum, metric) => sum + (metric.itemCount ?? 0), 0) / itemMetrics.length) * 10) / 10 : 0,
      averageMembers: memberMetrics.length ? Math.round((memberMetrics.reduce((sum, metric) => sum + (metric.memberCount ?? 0), 0) / memberMetrics.length) * 10) / 10 : 0,
    };
  }, [metrics]);

  return { metrics, summary, loading };
}
