"use client";

import { useState } from "react";
import { getGradePoints, isArrearGrade, normalizeGrade } from "@/lib/cgpa/calculator";
import { sanitizeSubjectCode, sanitizeText } from "@/lib/security/sanitize";
import type { ParsedSubject } from "@/lib/types";
import { subjectInputSchema } from "@/lib/validation/academic.schema";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ManualEntryForm({ onAdd }: { onAdd: (subjects: ParsedSubject[]) => void }) {
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [credits, setCredits] = useState(3);
  const [grade, setGrade] = useState("O");
  const [error, setError] = useState<string | null>(null);

  function handleAdd(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setError(null);

    try {
      const parsed = subjectInputSchema.safeParse({ subjectCode, subjectName, credits, grade });
      if (!parsed.success) {
        setError("Enter valid subject code, name, credits, and grade.");
        return;
      }

      const safeGrade = normalizeGrade(parsed.data.grade);
      onAdd([{
        subjectCode: sanitizeSubjectCode(parsed.data.subjectCode),
        subjectName: sanitizeText(parsed.data.subjectName, 120),
        credits: parsed.data.credits,
        grade: safeGrade,
        gradePoints: getGradePoints(safeGrade),
        isArrear: isArrearGrade(safeGrade),
        confidence: "high"
      }]);

      setSubjectCode("");
      setSubjectName("");
      setCredits(3);
      setGrade("O");
    } catch {
      setError("Unable to add subject. Please check the values.");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleAdd}>
      {error ? <div className="rounded-2xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div> : null}
      <div className="grid gap-4 md:grid-cols-4">
        <Input label="Subject code" onChange={(event) => setSubjectCode(event.target.value.toUpperCase())} placeholder="CS3491" value={subjectCode} />
        <div className="md:col-span-2">
          <Input label="Subject name" onChange={(event) => setSubjectName(event.target.value)} placeholder="Artificial Intelligence" value={subjectName} />
        </div>
        <Input label="Credits" max={6} min={1} onChange={(event) => setCredits(Number(event.target.value))} type="number" value={credits} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="block flex-1 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-text-muted">Grade</span>
          <select className="field" onChange={(event) => setGrade(event.target.value)} value={grade}>
            {["O", "A+", "A", "B+", "B", "C", "U", "RA", "W", "AB", "SA"].map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <Button className="sm:w-44" type="submit">Add subject</Button>
      </div>
    </form>
  );
}
