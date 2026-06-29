import { redirect } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { Sidebar } from "@/components/shared/Sidebar";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="min-w-0 flex-1 pb-20 md:pb-0">
          <Navbar user={user} />
          <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8">{children}</main>
        </div>
      </div>
    );
  } catch {
    redirect("/login");
  }
}
