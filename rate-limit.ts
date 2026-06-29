import { calculateEarnedCredits, calculateGPA, getClassification } from "@/lib/cgpa/calculator";
import type { ParsedSubject } from "@/lib/types";
import { Card } from "@/components/ui/Card";

export function GPAPreview({ subjects }: { subjects: ParsedSubject[] }) {
  const gpa = calculateGPA(subjects);
  const earnedCredits = calculateEarnedCredits(subjects);
  const arrears = subjects.filter((subject) => subject.isArrear).length;

  return (
    <Card>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted">Preview</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div><p className="font-mono text-3xl font-black text-primary">{gpa.toFixed(2)}</p><p className="text-xs text-text-muted">GPA</p></div>
        <div><p className="font-mono text-3xl font-black">{earnedCredits}</p><p className="text-xs text-text-muted">Credits</p></div>
        <div><p className="font-mono text-3xl font-black text-danger">{arrears}</p><p className="text-xs text-text-muted">Arrears</p></div>
      </div>
      <p className="mt-4 text-sm text-text-muted">{getClassification(gpa)}</p>
    </Card>
  );
}
