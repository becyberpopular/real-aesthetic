import { BOOKING_CATEGORIES, bookingUrl } from "./booking-data";
import { FramePopup } from "./FramePopup";
import type { Lang } from "./lang";

// Name, duration and the $50 deposit for the pop-up header, by GHL calendar id (the site shows no prices).
const SERVICES = new Map(
  BOOKING_CATEGORIES.flatMap((c) => c.services.map((s) => [s.calendarId, s] as const)),
);

const T = {
  es: {
    eyebrow: "Reservar cita",
    close: "Cerrar",
    loading: "Cargando calendario…",
    deposit: "Depósito de $50 para reservar",
  },
  en: {
    eyebrow: "Book appointment",
    close: "Close",
    loading: "Loading calendar…",
    deposit: "$50 deposit to book",
  },
};

// The calendar widget is themed in GHL with the same deep gold on ivory, so it blends into the panel.
export default function BookingPopup({
  calendarId,
  lang,
  onClose,
}: {
  calendarId: string;
  lang: Lang;
  onClose: () => void;
}) {
  const t = T[lang];
  const s = SERVICES.get(calendarId);
  return (
    <FramePopup
      src={bookingUrl(calendarId, lang)}
      eyebrow={t.eyebrow}
      title={s ? (lang === "es" ? s.es : s.en) : t.eyebrow}
      meta={
        s && (
          <>
            {s.minutes} min{" · "}
            <span className="ra-bk-price">{t.deposit}</span>
          </>
        )
      }
      loading={t.loading}
      closeLabel={t.close}
      onClose={onClose}
    />
  );
}
