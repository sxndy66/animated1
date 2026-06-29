import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "⌁" },
  { href: "/scanner", label: "Scanner", icon: "◎" },
  { href: "/arrears", label: "Arrears", icon: "△" },
  { href: "/attendance", label: "Attendance", icon: "◷" },
  { href: "/notes", label: "Notes", icon: "✎" },
  { href: "/notifications", label: "AU Alerts", icon: "◈" }
];

export function Sidebar() {
  return (
    <aside className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-bg-surface/95 px-2 py-2 backdrop-blur-xl md:sticky md:top-0 md:h-screen md:w-72 md:border-r md:border-t-0 md:px-4 md:py-6">
      <div className="hidden md:block">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 font-display text-xl font-black text-primary shadow-glow">A</div>
          <div>
            <p className="font-display text-xl font-black">Augraduate</p>
            <p className="text-xs text-text-muted">AU Performance Hub</p>
          </div>
        </Link>
      </div>
      <nav className="grid grid-cols-6 gap-1 md:grid-cols-1 md:gap-2">
        {links.map((link) => (
          <Link href={link.href} key={link.href} className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-center text-[11px] font-bold text-text-muted transition hover:bg-bg-elevated hover:text-white md:flex-row md:justify-start md:px-4 md:py-3 md:text-sm">
            <span aria-hidden="true" className="text-base text-primary">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
