import { z } from "zod";
export const pendingStatus = "pending" as const;
export const statusLabels: Record<string, string> = {
  pending: "Pending Confirmation",
  approved: "Confirmed",
  rejected: "Not Accepted",
};
export const reservationSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name.").max(100),
    phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number."),
    email: z.union([z.email(), z.literal("")]),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^\d{2}:\d{2}$/),
    guests: z.number().int().positive(),
    requests: z.string().max(1000),
    website: z.string().max(0),
  })
  .refine((d) => new Date(`${d.date}T${d.time}:00+05:30`).getTime() > Date.now(), {
    message: "Please select a future reservation date and time.",
    path: ["date"],
  });
export type ReservationInput = z.infer<typeof reservationSchema>;
export function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
