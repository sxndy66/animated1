"use client";

import { useCallback, useEffect, useState } from "react";
import { getNotificationsAction } from "@/lib/actions/academic";
import { formatDateIN } from "@/lib/utils";
import type { NotificationRecord } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";

export function NotificationsClient() {
  const [alerts, setAlerts] = useState<NotificationRecord[]>([]);
  const [hidden, setHidden] = useState<Set<string>>(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result = await getNotificationsAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setAlerts(result.data);
    } catch {
      setError("Unable to load AU alerts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  if (loading) return <LoadingState label="Loading AU alerts..." />;

  const visible = alerts.filter((alert) => !hidden.has(alert.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="badge border-warning/30 text-warning">University watch</p><h1 className="mt-3 font-display text-3xl font-black">AU Alerts</h1><p className="mt-2 text-sm text-text-muted">Results, timetables, revaluation, practical, and general notices.</p></div>
        <span className="badge">{visible.length} visible</span>
      </div>
      {error ? <ErrorState message={error} retry={load} /> : null}
      {visible.length === 0 ? <EmptyState title="No alerts" description="New Anna University alerts will appear here after they are added to Supabase." /> : (
        <div className="space-y-3">
          {visible.map((alert) => (
            <Card className="transition hover:border-primary/40" key={alert.id}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="mb-2 flex flex-wrap gap-2"><span className="badge uppercase">{alert.category}</span><span className="badge">{formatDateIN(alert.publishedAt ?? alert.scrapedAt)}</span></div>
                  <h2 className="font-bold leading-7">{alert.title}</h2>
                  {alert.url ? <a className="mt-3 inline-flex text-sm font-bold text-primary hover:underline" href={alert.url} rel="noopener noreferrer" target="_blank">View official notice →</a> : null}
                </div>
                <button className="text-left text-xs font-bold text-text-muted hover:text-danger sm:text-right" onClick={() => setHidden((current) => new Set(current).add(alert.id))} type="button">Dismiss</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
