import type { User } from "@supabase/supabase-js";
import { signOutAndRedirectAction } from "@/lib/actions/auth";

export function Navbar({ user }: { user: User }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg-base/70 px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted">Student console</p>
          <h1 className="font-display text-lg font-black">Augraduate</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden max-w-[220px] truncate text-xs text-text-muted sm:inline">{user.email ?? "Student"}</span>
          <form action={signOutAndRedirectAction}>
            <button className="btn-ghost px-3 py-2 text-xs" type="submit">Sign out</button>
          </form>
        </div>
      </div>
    </header>
  );
}
