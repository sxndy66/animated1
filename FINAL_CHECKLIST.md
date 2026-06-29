"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { createAttendanceAction, getAttendanceAction, updateAttendanceAction } from "@/lib/actions/academic";
import type { AttendanceRecord } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";

type EditMap = Record<string, { totalClasses: number; attendedClasses: number }>;

function percentage(record: Pick<AttendanceRecord, "totalClasses" | "attendedClasses">): number {
  if (record.totalClasses <= 0) return 0;
  return Math.round((record.attendedClasses / record.totalClasses) * 100);
}

export function AttendanceClient() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [subjectName, setSubjectName] = useState("");
  const [editing, setEditing] = useState<EditMap>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const load = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result = await getAttendanceAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setRecords(result.data);
    } catch {
      setError("Unable to load attendance.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  function createSubject(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    startTransition(async () => {
      setError(null);
      try {
        const result = await createAttendanceAction({ subjectName });
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setSubjectName("");
        await load();
      } catch {
        setError("Unable to add subject.");
      }
    });
  }

  function saveRecord(id: string): void {
    const edit = editing[id];
    if (!edit) return;

    startTransition(async () => {
      try {
        const result = await updateAttendanceAction({ id, totalClasses: edit.totalClasses, attendedClasses: edit.attendedClasses });
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setEditing((current) => {
          const next = { ...current };
          delete next[id];
          return next;
        });
        await load();
      } catch {
        setError("Unable to update attendance.");
      }
    });
  }

  if (loading) return <LoadingState label="Loading attendance..." />;

  return (
    <div className="space-y-6">
      <div><p className="badge border-accent/30 text-accent">Attendance</p><h1 className="mt-3 font-display text-3xl font-black">Attendance Tracker</h1><p className="mt-2 text-sm text-text-muted">Keep every subject above the safe 75% line.</p></div>
      {error ? <ErrorState message={error} retry={load} /> : null}
      <Card>
        <form className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={createSubject}>
          <div className="flex-1"><Input label="New subject" onChange={(event) => setSubjectName(event.target.value)} placeholder="Data Structures" value={subjectName} /></div>
          <Button loading={isPending} type="submit">Add subject</Button>
        </form>
      </Card>
      {records.length === 0 ? <EmptyState title="No attendance records" description="Add a subject and update total/attended counts after each class." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {records.map((record) => {
            const edit = editing[record.id];
            const view = edit ?? record;
            const pct = percentage(view);
            const danger = view.totalClasses > 0 && pct < 75;
            return (
              <Card className={danger ? "border-danger/30" : "border-border"} key={record.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><h3 className="truncate font-bold">{record.subjectName}</h3><p className={danger ? "mt-1 font-mono text-sm font-black text-danger" : "mt-1 font-mono text-sm font-black text-accent"}>{pct}% attendance</p></div>
                  <span className="badge">{view.attendedClasses}/{view.totalClasses}</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-bg-base"><div className={danger ? "h-full rounded-full bg-danger" : "h-full rounded-full bg-accent"} style={{ width: `${Math.min(pct, 100)}%` }} /></div>
                {edit ? (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Input label="Total" min={0} onChange={(event) => setEditing((current) => ({ ...current, [record.id]: { ...edit, totalClasses: Number(event.target.value) } }))} type="number" value={edit.totalClasses} />
                    <Input label="Attended" min={0} onChange={(event) => setEditing((current) => ({ ...current, [record.id]: { ...edit, attendedClasses: Number(event.target.value) } }))} type="number" value={edit.attendedClasses} />
                    <Button className="col-span-2" loading={isPending} onClick={() => saveRecord(record.id)} type="button">Save counts</Button>
                  </div>
                ) : (
                  <Button className="mt-4 w-full" onClick={() => setEditing((current) => ({ ...current, [record.id]: { totalClasses: record.totalClasses, attendedClasses: record.attendedClasses } }))} type="button" variant="ghost">Update counts</Button>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
