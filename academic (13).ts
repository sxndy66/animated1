"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { createNoteAction, getNotesAction } from "@/lib/actions/academic";
import { formatDateIN } from "@/lib/utils";
import type { NoteRecord, NoteType } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";

export function NotesClient() {
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [filter, setFilter] = useState<"all" | NoteType>("all");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<NoteType>("note");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const load = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result = await getNotesAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setNotes(result.data);
    } catch {
      setError("Unable to load notes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const visibleNotes = useMemo(() => (filter === "all" ? notes : notes.filter((note) => note.type === filter)), [filter, notes]);

  function saveNote(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    startTransition(async () => {
      setError(null);
      try {
        const result = await createNoteAction({ title, subjectCode, content, type });
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setTitle("");
        setSubjectCode("");
        setContent("");
        setType("note");
        setShowForm(false);
        await load();
      } catch {
        setError("Unable to save note.");
      }
    });
  }

  if (loading) return <LoadingState label="Loading notes..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="badge border-primary/30 text-primary">Study vault</p><h1 className="mt-3 font-display text-3xl font-black">Notes & PYQ</h1><p className="mt-2 text-sm text-text-muted">Store study notes, PYQs, lab reminders, and syllabus blocks.</p></div>
        <Button onClick={() => setShowForm((value) => !value)} type="button">{showForm ? "Close form" : "Add note"}</Button>
      </div>
      {error ? <ErrorState message={error} retry={load} /> : null}
      {showForm ? (
        <Card className="border-primary/30 bg-primary/5">
          <form className="space-y-4" onSubmit={saveNote}>
            <div className="grid gap-4 md:grid-cols-3">
              <Input label="Title" onChange={(event) => setTitle(event.target.value)} placeholder="Unit 1 important formulas" value={title} />
              <Input label="Subject code" onChange={(event) => setSubjectCode(event.target.value.toUpperCase())} placeholder="CS3491" value={subjectCode} />
              <label className="block space-y-2"><span className="text-xs font-bold uppercase tracking-[0.18em] text-text-muted">Type</span><select className="field" onChange={(event) => setType(event.target.value as NoteType)} value={type}><option value="note">Note</option><option value="pyq">PYQ</option><option value="lab">Lab</option><option value="syllabus">Syllabus</option></select></label>
            </div>
            <Textarea label="Content" onChange={(event) => setContent(event.target.value)} placeholder="Write clean exam-focused notes..." rows={7} value={content} />
            <Button loading={isPending} type="submit">Save note</Button>
          </form>
        </Card>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {(["all", "note", "pyq", "lab", "syllabus"] as const).map((item) => <button className={filter === item ? "btn-primary px-4 py-2 text-sm capitalize" : "btn-ghost px-4 py-2 text-sm capitalize"} key={item} onClick={() => setFilter(item)} type="button">{item}</button>)}
      </div>
      {visibleNotes.length === 0 ? <EmptyState title="No notes found" description="Add your first note, PYQ, lab detail, or syllabus summary." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleNotes.map((note) => (
            <Card className="transition hover:border-primary/40" key={note.id}>
              <div className="flex items-start justify-between gap-3"><h2 className="min-w-0 truncate font-bold">{note.title}</h2><span className="badge uppercase">{note.type}</span></div>
              <p className="mt-3 text-xs font-bold text-primary">{note.subjectCode}</p>
              <p className="line-clamp-3 mt-3 text-sm leading-6 text-text-muted">{note.content}</p>
              <p className="mt-4 text-xs text-text-muted">{formatDateIN(note.createdAt)}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
