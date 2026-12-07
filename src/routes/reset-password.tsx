import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CafeLayout, PageTop } from "@/components/cafe-layout";
import { pageHead } from "@/lib/cafe";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead("Reset Password", "Secure password reset for Chai & Co. café administrator accounts."),
  component: Reset,
});
function Reset() {
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setReady(!!data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setReady(!!s));
    return () => data.subscription.unsubscribe();
  }, []);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password !== form.get("confirm")) {
      setMessage("The passwords do not match.");
      setBusy(false);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Your password has been updated.");
    setBusy(false);
  }
  return (
    <CafeLayout>
      <PageTop
        label="Café account"
        title="A Fresh Start."
        description="Reset your administrator password."
      />
      <section className="section admin-login">
        {ready ? (
          <form onSubmit={save} className="grid gap-5">
            <label className="field">
              New password
              <input
                type="password"
                name="password"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </label>
            <label className="field">
              Confirm new password
              <input
                type="password"
                name="confirm"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </label>
            <Button variant="cafe" disabled={busy}>
              Update password
            </Button>
          </form>
        ) : (
          <p className="form-note">
            Open the secure link in your password reset email to continue.
          </p>
        )}
        {message && (
          <p role="status" className="my-5">
            {message}
          </p>
        )}
        <Link className="text-link mt-5" to="/admin">
          Back to sign in
        </Link>
      </section>
    </CafeLayout>
  );
}
