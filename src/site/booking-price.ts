import { BOOKING_DEPOSIT } from "./booking-info";
import type { Lang } from "./lang";
import reputation from "./reputation.json";

// What a service costs to book: the initial consultation is free (since 2026-12-15), everything else takes the
// deposit. The charge itself is set on each GHL calendar, so keep this in step with it.
const FREE_CALENDARS = new Set<string>([reputation.consultationCalendarId]);

export const isFreeBooking = (calendarId: string) => FREE_CALENDARS.has(calendarId);

const deposit = {
  es: `Depósito de $${BOOKING_DEPOSIT} para reservar`,
  en: `$${BOOKING_DEPOSIT} deposit to book`,
};

/** Line for a service shown under its own name: "Sin costo" or "Depósito de $50 para reservar". */
export const bookingPrice = (calendarId: string, lang: Lang) =>
  isFreeBooking(calendarId) ? { es: "Sin costo", en: "Free" }[lang] : deposit[lang];

/** Line for a treatment page, where "free" must not read as the treatment being free. */
export const treatmentBookingPrice = (calendarIds: string[], lang: Lang) =>
  calendarIds.length > 0 && calendarIds.every(isFreeBooking)
    ? { es: "Consulta sin costo", en: "Free consultation" }[lang]
    : deposit[lang];
