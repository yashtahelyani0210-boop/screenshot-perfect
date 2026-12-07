import { describe, it, expect, vi, afterEach } from "vitest";
import { reservationSchema, pendingStatus, statusLabels } from "./reservations";
import { menuItems } from "./cafe";
const valid = {
  name: "Test Guest",
  phone: "7974417500",
  email: "",
  date: "2026-12-10",
  time: "15:00",
  guests: 2,
  requests: "",
  website: "",
};
afterEach(() => vi.useRealTimers());
describe("Café business rules", () => {
  it("prices Lemon Tea at ₹20", () =>
    expect(menuItems.find((i) => i.name === "Lemon Tea")?.price).toBe(20));
  it("prices Hot Coffee at ₹30", () =>
    expect(menuItems.find((i) => i.name === "Hot Coffee")?.price).toBe(30));
  it("does not invent a price for unverified Masala Chai", () =>
    expect(menuItems.find((i) => i.name === "Masala Chai")?.price).toBeUndefined());
  it("keeps requests pending until café acceptance", () => {
    expect(pendingStatus).toBe("pending");
    expect(statusLabels[pendingStatus]).toBe("Pending Confirmation");
    expect(statusLabels["approved"]).toBe("Confirmed");
  });
  it("allows optional email", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-07T18:00:00Z"));
    expect(reservationSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid mobile number", () =>
    expect(reservationSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false));
  it("rejects a past date and time in India", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T10:00:00Z"));
    expect(reservationSchema.safeParse({ ...valid, time: "15:00" }).success).toBe(false);
  });
  it("rejects an empty name", () =>
    expect(reservationSchema.safeParse({ ...valid, name: "" }).success).toBe(false));
  it("rejects a zero guest count", () =>
    expect(reservationSchema.safeParse({ ...valid, guests: 0 }).success).toBe(false));
});
