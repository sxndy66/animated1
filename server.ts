"use client";

import type { ParsedSubject } from "@/lib/types";

export function SubjectTable({ subjects, onChange }: { subjects: ParsedSubject[]; onChange: (subjects: ParsedSubject[]) => void }) {
  function removeSubject(index: number): void {
    try {
      onChange(subjects.filter((_, itemIndex) => itemIndex !== index));
    } catch {
      onChange(subjects);
    }
  }

  if (subjects.length === 0) return null;

  return (
    <div className="card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-border bg-bg-elevated text-xs uppercase tracking-[0.16em] text-text-muted">
            <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Subject</th><th className="px-4 py-3">Credits</th><th className="px-4 py-3">Grade</th><th className="px-4 py-3">Status</th><th className="px-4 py-3" /></tr>
          </thead>
          <tbody>
            {subjects.map((subject, index) => (
              <tr className="border-b border-border/70 last:border-0" key={`${subject.subjectCode}-${index}`}>
                <td className="px-4 py-3 font-mono text-primary">{subject.subjectCode}</td>
                <td className="px-4 py-3">{subject.subjectName}</td>
                <td className="px-4 py-3">{subject.credits}</td>
                <td className="px-4 py-3 font-mono font-bold">{subject.grade}</td>
                <td className="px-4 py-3"><span className={subject.isArrear ? "badge border-danger/30 text-danger" : "badge border-accent/30 text-accent"}>{subject.isArrear ? "Arrear" : "Pass"}</span></td>
                <td className="px-4 py-3 text-right"><button className="text-xs font-bold text-danger hover:underline" onClick={() => removeSubject(index)} type="button">Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
