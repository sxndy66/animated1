"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { createSemesterAction, getSemestersAction } from "@/lib/actions/academic";
import { calculateGPA, getClassification } from "@/lib/cgpa/calculator";
import type { ParsedSubject, SemesterRecord } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { GPAPreview } from "@/components/scanner/GPAPreview";
import { ManualEntryForm } from "@/components/scanner/ManualEntryForm";
import { SubjectTable } from "@/components/scanner/SubjectTable";

export function DashboardClient() {
  const [semesters, setSemesters] = useState<SemesterRecord[]>([]);
  const [pendingSubjects, setPendingSubjects] = useState<ParsedSubject[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [semesterNumber, setSemesterNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const loadSemesters = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result = await getSemestersAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setSemesters(result.data);
      const used = new Set(result.data.map((item) => item.semesterNumber));
      const next = Array.from({ length: 8 }, (_, index) => index + 1).find((value) => !used.has(value));
      setSemesterNumber(next ?? 8);
    } catch {
      setError("Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadSemesters(); }, [loadSemesters]);

  const allSubjects = useMemo(() => semesters.flatMap((semester) => semester.subjects), [semesters]);
  const cgpa = useMemo(() => calculateGPA(allSubjects), [allSubjects]);
  const totalCredits = useMemo(() => semesters.reduce((sum, semester) => sum + semester.totalCredits, 0), [semesters]);
  const arrears = useMemo(() => allSubjects.filter((subject) => subject.isArrear && !subject.arrearCleared).length, [allSubjects]);

  function saveSemester(): void {
    startTransition(async () => {
      try {
        const result = await createSemesterAction({
          semesterNumber,
          subjects: pendingSubjects.map((subject) => ({ subjectCode: subject.subjectCode, subjectName: subject.subjectName, credits: subject.credits, grade: subject.grade }))
        });
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setPendingSubjects([]);
        setShowAdd(false);
        await loadSemesters();
      } catch {
        setError("Unable to save semester.");
      }
    });
  }

  if (loading) return <LoadingState label="Loading dashboard..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="badge border-primary/30 text-primary">Academic command center</p>
          <h1 className="mt-3 font-display text-3xl font-black">CGPA Dashboard</h1>
          <p className="mt-2 text-sm text-text-muted">Track semesters, credits, arrears, and classification.</p>
        </div>
        <Button onClick={() => setShowAdd(true)} type="button">Add semester</Button>
      </div>

      {error ? <ErrorState message={error} retry={loadSemesters} /> : null}

      <div className="grid gap-4 md:grid-cols-4">
        <Card><p className="text-xs uppercase tracking-[0.18em] text-text-muted">Overall CGPA</p><p className="mt-2 font-mono text-4xl font-black text-primary">{cgpa.toFixed(2)}</p><p className="mt-1 text-sm text-text-muted">{getClassification(cgpa)}</p></Card>
        <Card><p className="text-xs uppercase tracking-[0.18em] text-text-muted">Semesters</p><p className="mt-2 font-mono text-4xl font-black">{semesters.length}</p></Card>
        <Card><p className="text-xs uppercase tracking-[0.18em] text-text-muted">Credits</p><p className="mt-2 font-mono text-4xl font-black text-accent">{totalCredits}</p></Card>
        <Card><p className="text-xs uppercase tracking-[0.18em] text-text-muted">Open arrears</p><p className="mt-2 font-mono text-4xl font-black text-danger">{arrears}</p></Card>
      </div>

      {showAdd ? (
        <Card className="border-primary/30 bg-primary/5">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div><h2 className="font-display text-xl font-black">Add Semester {semesterNumber}</h2><p className="text-sm text-text-muted">Add subjects manually or through scanner page.</p></div>
            <select className="field w-full sm:w-44" onChange={(event) => setSemesterNumber(Number(event.target.value))} value={semesterNumber}>
              {Array.from({ length: 8 }, (_, index) => index + 1).map((value) => <option key={value} value={value}>Semester {value}</option>)}
            </select>
          </div>
          <ManualEntryForm onAdd={(subjects) => setPendingSubjects((current) => [...current, ...subjects])} />
          <div className="mt-5 space-y-5">
            <SubjectTable subjects={pendingSubjects} onChange={setPendingSubjects} />
            {pendingSubjects.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                <GPAPreview subjects={pendingSubjects} />
                <div className="flex flex-col gap-3">
                  <Button loading={isPending} onClick={saveSemester} type="button">Save semester</Button>
                  <Button onClick={() => { setShowAdd(false); setPendingSubjects([]); }} type="button" variant="ghost">Cancel</Button>
                </div>
              </div>
            ) : null}
          </div>
        </Card>
      ) : null}

      {semesters.length === 0 ? (
        <EmptyState title="No semesters yet" description="Add your first semester to start CGPA tracking." action={<Button onClick={() => setShowAdd(true)} type="button">Start tracking</Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {semesters.map((semester) => (
            <Card className="transition hover:border-primary/40" key={semester.id}>
              <div className="flex items-start justify-between"><span className="badge">SEM {semester.semesterNumber}</span><span className="font-mono text-2xl font-black text-primary">{semester.gpa.toFixed(2)}</span></div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-bg-base"><div className="h-full rounded-full bg-primary" style={{ width: `${semester.gpa * 10}%` }} /></div>
              <div className="mt-4 flex justify-between text-sm text-text-muted"><span>{semester.subjects.length} subjects</span><span>{semester.totalCredits} credits</span></div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
