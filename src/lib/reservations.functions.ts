import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { reservationSchema, type ReservationInput } from "@/lib/reservations";
export const submitReservation = createServerFn({ method: "POST" })
  .inputValidator((input: ReservationInput) => reservationSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key)
      throw new Error("Reservations are temporarily unavailable. Please call the café.");
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
            headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });
    const { data: reference, error } = await client.rpc("submit_reservation", {
      p_name: data.name,
      p_phone: data.phone,
      p_email: data.email,
      p_date: data.date,
      p_time: data.time,
      p_guests: data.guests,
      p_requests: data.requests,
    });
    if (error) throw new Error(error.message);
    if (!reference) throw new Error("Your request could not be saved. Please try again.");
    return { reference, status: "pending" as const };
  });
