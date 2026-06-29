"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { loginSchema } from "@/lib/validation/auth.schema";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export function LoginForm() {
  const supabase = useMemo(() => createClient(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setNotice(null);

    try {
      const parsed = loginSchema.safeParse({ email, password });
      if (!parsed.success) {
        setError("Enter a valid email and a password with at least 6 characters.");
        return;
      }

      const allowed = checkRateLimit(`auth:${parsed.data.email.toLowerCase()}`, 6, 60000);
      if (!allowed) {
        setError("Too many attempts. Wait one minute and try again.");
        return;
      }

      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        setNotice("Account created. Check your email if confirmation is enabled.");
        return;
      }

      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password
      });
      if (loginError) {
        setError(loginError.message);
        return;
      }
      window.location.assign("/dashboard");
    } catch {
      setError("Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 className="font-display text-xl font-black">{isSignUp ? "Create your account" : "Sign in to continue"}</h2>
      <p className="mt-1 text-sm text-text-muted">{isSignUp ? "Start tracking your AU performance." : "Open your student dashboard."}</p>
      {error ? <div className="mt-5 rounded-2xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div> : null}
      {notice ? <div className="mt-5 rounded-2xl border border-accent/30 bg-accent/10 p-3 text-sm text-accent">{notice}</div> : null}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <Input autoComplete="email" inputMode="email" label="Email" onChange={(event) => setEmail(event.target.value)} placeholder="student@example.com" required type="email" value={email} />
        <Input autoComplete={isSignUp ? "new-password" : "current-password"} label="Password" minLength={6} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 6 characters" required type="password" value={password} />
        <Button className="w-full" loading={loading} type="submit">{isSignUp ? "Create account" : "Sign in"}</Button>
      </form>
      <div className="mt-5 border-t border-border pt-5 text-center text-sm text-text-muted">
        {isSignUp ? "Already have an account?" : "New to Augraduate?"}{" "}
        <button className="font-bold text-primary hover:underline" onClick={() => { setIsSignUp((value) => !value); setError(null); setNotice(null); }} type="button">
          {isSignUp ? "Sign in" : "Create account"}
        </button>
      </div>
    </Card>
  );
}
