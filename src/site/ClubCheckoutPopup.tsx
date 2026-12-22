import { FramePopup } from "./FramePopup";
import type { Lang } from "./lang";

const T = {
  es: {
    title: "Únete al Club",
    price: "$199 al mes",
    newTab: "Abrir en otra pestaña",
    loading: "Cargando pago…",
    close: "Cerrar",
  },
  en: {
    title: "Join the Club",
    price: "$199 a month",
    newTab: "Open in a new tab",
    loading: "Loading checkout…",
    close: "Close",
  },
};

// The $199 membership's GHL payment link, embedded. A click outside doesn't close it, so typed details aren't lost.
// Narrow on purpose: between 768 and 1023px wide, GHL's checkout cuts the form off and the pay button can't be reached.
// The chat bubble hides meanwhile: on phones it sits on top of the payment fields.
export default function ClubCheckoutPopup({
  url,
  lang,
  onClose,
}: {
  url: string;
  lang: Lang;
  onClose: () => void;
}) {
  const t = T[lang];
  return (
    <>
      <style>{`chat-widget{display:none !important;}`}</style>
      <FramePopup
        src={url}
        eyebrow="Real Aesthetic Club"
        title={t.title}
        meta={
          <>
            <span className="ra-bk-price">{t.price}</span>
            {" · "}
            <a href={url} target="_blank" rel="noopener" data-new-tab>
              {t.newTab}
            </a>
          </>
        }
        loading={t.loading}
        closeLabel={t.close}
        closeOnBackdrop={false}
        narrow
        onClose={onClose}
      />
    </>
  );
}
