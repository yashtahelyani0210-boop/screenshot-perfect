import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CafeLayout, PageTop } from "@/components/cafe-layout";
import { phone, photos, pageHead } from "@/lib/cafe";
import { reservationSchema, todayInIndia, statusLabels } from "@/lib/reservations";
import { submitReservation } from "@/lib/reservations.functions";
export const Route = createFileRoute("/reservations")({
  head: () =>
    pageHead(
      "Table Reservations",
      "Request a table at Chai & Co., Durg. All requests stay pending until the café accepts your reservation.",
    ),
  component: Reservations,
});
function Reservations() {
  const submit = useServerFn(submitReservation);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<{ reference: string; status: string } | null>(null);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const parsed = reservationSchema.safeParse({
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? "").replace(/\s/g, ""),
      email: String(form.get("email") ?? ""),
      date: String(form.get("date") ?? ""),
      time: String(form.get("time") ?? ""),
      guests: Number(form.get("guests")),
      requests: String(form.get("requests") ?? ""),
      website: String(form.get("website") ?? ""),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      setBooking(await submit({ data: parsed.data }));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Your request could not be saved. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <CafeLayout>
      <PageTop
        label="Make time for a little togetherness"
        title="A Table for Your Stories."
        description="Plan your visit. We’ll take care of the warm welcome."
      />
      <section className="section reservation-grid">
        <div>
          <span className="section-label">See you over chai</span>
          <h2>
            Bring your people.
            <br />
            Stay for a while.
          </h2>
          <p className="text-muted-foreground text-sm my-5">
            A catch-up with friends, a quiet coffee, or a moment worth sharing. Send us your table
            request and the café will get in touch.
          </p>
          <img className="intro-image" src={photos.chai} alt="Chai ready for a conversation" />
          <p className="form-note mt-5">
            Requests are not confirmed until accepted by the café. For a same-day visit or a larger
            group, please call us.
          </p>
          <a className="text-link mt-4" href={`tel:${phone}`}>
            <Phone size={14} /> +91 79744 17500
          </a>
        </div>
        <div>
          {booking ? (
            <div className="confirmation" role="status">
              <CalendarDays size={42} strokeWidth={1.2} />
              <h2>Your request is with us.</h2>
              <span className="status">{statusLabels[booking.status]}</span>
              <p className="form-note">Your booking reference</p>
              <p className="reference">{booking.reference}</p>
              <p className="form-note">
                Your table is not yet confirmed. The café will contact you on the mobile number you
                provided after reviewing your request.
              </p>
              <Button asChild variant="cafe" className="mt-7">
                <Link to="/menu">
                  Explore Our Menu <ArrowUpRight />
                </Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="form-grid">
              <label className="field full">
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Full name"
                />
              </label>
              <label className="field">
                Mobile number
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  pattern="[6-9][0-9 ]{9,14}"
                  placeholder="10-digit mobile number"
                />
              </label>
              <label className="field">
                Email <span className="sr-only">optional</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email (optional)"
                />
              </label>
              <label className="field">
                Reservation date
                <input type="date" name="date" min={todayInIndia()} required />
              </label>
              <label className="field">
                Reservation time
                <input type="time" name="time" required />
              </label>
              <label className="field full">
                Number of guests
                <input name="guests" type="number" min={1} step={1} defaultValue={2} required />
              </label>
              <label className="field full">
                Special requests{" "}
                <textarea
                  name="requests"
                  maxLength={1000}
                  placeholder="Anything you’d like us to know? (optional)"
                />
              </label>
              <div className="hidden" aria-hidden="true">
                <input name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="field full">
                <p className="form-note">
                  <Clock className="inline mr-1" size={13} /> Your request will be pending until the
                  café accepts it. Your contact details are used only to arrange your visit.
                </p>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <Button variant="cafe" type="submit" disabled={busy}>
                  {busy ? "Sending your request…" : "Request a Table"}
                  <ArrowUpRight />
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </CafeLayout>
  );
}
