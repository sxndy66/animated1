import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#6C63FF 1px, transparent 1px), linear-gradient(90deg, #6C63FF 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <section className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl border border-primary/40 bg-bg-surface text-2xl font-black text-primary shadow-glow">A</div>
          <h1 className="font-display text-4xl font-black tracking-tight">Augraduate</h1>
          <p className="mt-2 text-sm text-text-muted">Anna University performance, arrear, attendance, and alert hub.</p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-xs leading-6 text-text-muted">Built secure-first for students. Your records stay protected by Supabase RLS.</p>
      </section>
    </main>
  );
}
