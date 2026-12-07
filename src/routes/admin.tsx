import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useQuery, queryOptions, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Check, X, RefreshCw, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CafeLayout, PageTop } from "@/components/cafe-layout";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { pageHead } from "@/lib/cafe";
import { statusLabels } from "@/lib/reservations";
export const Route = createFileRoute("/admin")({
  head: () => ({
    ...pageHead(
      "Café Administrator",
      "Private reservation management for authorised Chai & Co. administrators.",
    ),
    meta: [
      ...pageHead(
        "Café Administrator",
        "Private reservation management for authorised Chai & Co. administrators.",
      ).meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});
function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("pending");
  const qc = useQueryClient();
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const role = useQuery(
    queryOptions({
      queryKey: ["admin-role", session?.user.id],
      enabled: !!session,
      queryFn: async () => {
        if (!session) return false;
        const { data, error } = await supabase.rpc("has_role", {
          _user_id: session.user.id,
          _role: "admin",
        });
        if (error) throw error;
        return data;
      },
    }),
  );
  const bookings = useQuery(
    queryOptions({
      queryKey: ["admin-reservations", session?.user.id, filter],
      enabled: role.data === true,
      queryFn: async () => {
        let query = supabase
          .from("reservations")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(200);
        if (filter !== "all") query = query.eq("status", filter);
        const { data, error } = await query;
        if (error) throw error;
        return data;
      },
      refetchInterval: 60000,
    }),
  );
  async function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    if (error) setError(error.message);
    setBusy(false);
  }
  async function social(provider: "google" | "lovable") {
    setError("");
    sessionStorage.setItem("cafe-auth-return", "/admin");
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin + "/admin",
    });
    if (result.error) setError(result.error.message);
  }
  async function update(id: string, status: "approved" | "rejected") {
    setBusy(true);
    setError("");
    const { data, error } = await supabase
      .from("reservations")
      .update({ status })
      .eq("id", id)
      .eq("status", "pending")
      .select("id");
    if (error) setError(error.message);
    else if (!data?.length) setError("This request was already updated. Refresh the list.");
    await qc.invalidateQueries({ queryKey: ["admin-reservations"] });
    setBusy(false);
  }
  async function resetPassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.resetPasswordForEmail(String(form.get("email") ?? ""), {
      redirectTo: window.location.origin + "/reset-password",
    });
    if (error) setError(error.message);
    else setMessage("If this account exists, a password reset link has been sent.");
  }
  return (
    <CafeLayout>
      <PageTop
        label="Chai & Co. · Private workspace"
        title="Table Requests"
        description="A warm welcome begins with a little planning."
      />
      <section className="section">
        {!ready ? (
          <p>Loading…</p>
        ) : !session ? (
          <div className="admin-login">
            <h2 className="mb-6">Café sign in</h2>
            <form onSubmit={signIn} className="form-grid">
              <label className="field full">
                Email
                <input name="email" type="email" autoComplete="username" required />
              </label>
              <label className="field full">
                Password
                <input name="password" type="password" autoComplete="current-password" required />
              </label>
              <Button className="col-span-2" type="submit" variant="cafe" disabled={busy}>
                Sign In
              </Button>
            </form>
            <div className="grid gap-3 mt-4">
              <Button variant="outline" onClick={() => social("google")}>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                Continue with Google
              </Button>
              <Button variant="outline" onClick={() => social("lovable")}>
                <LovableMark />
                Continue with Lovable
              </Button>
            </div>
            <details className="mt-6 text-sm">
              <summary>Forgot your password?</summary>
              <form onSubmit={resetPassword} className="grid gap-3 mt-3">
                <label className="field">
                  Account email
                  <input name="email" type="email" required />
                </label>
                <Button variant="outline" type="submit">
                  Send reset link
                </Button>
              </form>
            </details>
            <p className="form-note mt-6">
              Only accounts assigned café administrator access can see bookings.
            </p>
          </div>
        ) : role.isLoading ? (
          <p>Checking access…</p>
        ) : role.data !== true ? (
          <div className="text-center">
            <h2>Administrator access required</h2>
            <p className="form-note my-5">
              This account hasn’t been assigned café administrator access.
            </p>
            <Button onClick={() => supabase.auth.signOut()} variant="outline">
              Sign Out
            </Button>
          </div>
        ) : (
          <>
            <div className="admin-tools">
              <div className="flex gap-2 flex-wrap">
                {["pending", "approved", "rejected", "all"].map((s) => (
                  <Button
                    key={s}
                    variant={filter === s ? "default" : "outline"}
                    onClick={() => setFilter(s)}
                  >
                    {s === "all" ? "All" : statusLabels[s]}
                  </Button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  size="icon"
                  title="Refresh bookings"
                  aria-label="Refresh bookings"
                  variant="outline"
                  onClick={() => bookings.refetch()}
                >
                  <RefreshCw />
                </Button>
                <Button
                  size="icon"
                  title="Sign out"
                  aria-label="Sign out"
                  variant="outline"
                  onClick={async () => {
                    await supabase.auth.signOut();
                    qc.clear();
                  }}
                >
                  <LogOut />
                </Button>
              </div>
            </div>
            {bookings.isLoading ? (
              <p>Loading table requests…</p>
            ) : bookings.error ? (
              <p className="form-error">Could not load requests. Please refresh.</p>
            ) : bookings.data?.length ? (
              <div className="admin-list">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Guest / reference</th>
                      <th>Contact</th>
                      <th>Date & time</th>
                      <th>Guests</th>
                      <th>Requests</th>
                      <th>Status / action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.data.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <strong>{b.name}</strong>
                          <br />
                          {b.reference}
                        </td>
                        <td>
                          <a href={`tel:+91${b.phone}`}>{b.phone}</a>
                          <br />
                          {b.email}
                        </td>
                        <td>
                          {b.reservation_date}
                          <br />
                          {b.reservation_time.slice(0, 5)} IST
                        </td>
                        <td>{b.guests}</td>
                        <td>{b.requests || "—"}</td>
                        <td>
                          {statusLabels[b.status]}
                          {b.status === "pending" && (
                            <div className="flex gap-2 mt-3">
                              <Button
                                variant="outline"
                                size="sm"
                                disabled={busy}
                                onClick={() => update(b.id, "approved")}
                              >
                                <Check />
                                Approve
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                disabled={busy}
                                onClick={() => update(b.id, "rejected")}
                              >
                                <X />
                                Reject
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="form-note py-10">No requests in this view.</p>
            )}
            <p className="form-note mt-5">
              Showing up to 200 latest requests. Please contact guests directly after accepting or
              declining a request. Email notifications are not yet configured.
            </p>
          </>
        )}
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="form-note mt-4">
            {message}
          </p>
        )}
      </section>
    </CafeLayout>
  );
}
