import type { Metadata } from "next";
import { NotesClient } from "@/components/notes/NotesClient";

export const metadata: Metadata = { title: "Notes" };

export default function Page() {
  return <NotesClient />;
}
