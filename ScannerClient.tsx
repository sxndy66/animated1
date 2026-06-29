import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sanitizeRedirectPath } from "@/lib/security/sanitize";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const next = sanitizeRedirectPath(url.searchParams.get("next") ?? "/dashboard");

    if (!code) return NextResponse.redirect(`${url.origin}/login?error=missing_code`);

    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return NextResponse.redirect(`${url.origin}/login?error=auth_failed`);

    return NextResponse.redirect(`${url.origin}${next}`);
  } catch {
    const fallbackUrl = new URL(request.url);
    return NextResponse.redirect(`${fallbackUrl.origin}/login?error=auth_failed`);
  }
}
