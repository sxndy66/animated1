"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { getArrearsAction, updateArrearAction, type ArrearRecord } from "@/lib/actions/academic";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";

export function ArrearsClient() {
  const [arrears, setArrears] = useState<ArrearRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const load = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result = await getArrearsAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setArrears(result.data);
    } catch {
      setError("Unable to load arrears.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const pending = useMemo(() => arrears.filter((item) => !item.arrearCleared), [arrears]);
  const cleared = useMemo(() => arrears.filter((item) => item.arrearCleared), [arrears]);

  function update(subjectId: string, clearedStatus: boolean): void {
    startTransition(async () => {
      try {
        const result = await updateArrearAction({ subjectId, cleared: clearedStatus });
        if (!result.ok) {
          setError(result.message);
          return;
        }
        await load();
      } catch {
        setError("Unable to update arrear status.");
      }
    });
  }

  if (loading) return <LoadingState label="Loading arrears..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="badge border-danger/30 text-danger">Recovery board</p><h1 className="mt-3 font-display text-3xl font-black">Arrear Board</h1><p className="mt-2 text-sm text-text-muted">Track pending and cleared arrear subjects.</p></div>
        <div className="flex gap-3"><span className="badge border-danger/30 text-danger">{pending.length} pending</span><span className="badge border-accent/30 text-accent">{cleared.length} cleared</span></div>
      </div>
      {error ? <ErrorState message={error} retry={load} /> : null}
      {arrears.length === 0 ? <EmptyState title="No arrears detected" description="Great work. Failed grades will appear here automatically." /> : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-black text-danger">Pending</h2>
            {pending.length === 0 ? <Card className="text-sm text-text-muted">No pending arrears.</Card> : pending.map((subject) => (
              <Card className="border-danger/25" key={subject.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="font-mono text-sm font-bold text-primary">{subject.subjectCode}</p><h3 className="mt-1 truncate font-bold">{subject.subjectName}</h3><p className="mt-1 text-sm text-text-muted">Semester {subject.semesterNumber} · {subject.credits} credits · Grade {subject.grade}</p></div>
                  <Button loading={isPending} onClick={() => update(subject.id, true)} type="button" variant="ghost">Mark cleared</Button>
                </div>
              </Card>
            ))}
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-xl font-black text-accent">Cleared</h2>
            {cleared.length === 0 ? <Card className="text-sm text-text-muted">No cleared arrears yet.</Card> : cleared.map((subject) => (
              <Card className="border-accent/20 opacity-80" key={subject.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="font-mono text-sm font-bold text-primary line-through">{subject.subjectCode}</p><h3 className="mt-1 truncate font-bold line-through">{subject.subjectName}</h3><p className="mt-1 text-sm text-text-muted">Semester {subject.semesterNumber} · {subject.credits} credits</p></div>
                  <Button loading={isPending} onClick={() => update(subject.id, false)} type="button" variant="ghost">Revert</Button>
                </div>
              </Card>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
