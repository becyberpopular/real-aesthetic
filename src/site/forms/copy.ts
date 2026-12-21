import type { Lang } from "@/site/lang";

export type NavItem = { href: string; label: string; active?: boolean };

export type FormsCopy = {
  langLabel: string;
  nav: NavItem[];
  cta: { href: string; label: string };
  pretitle: string;
  title: [string, string];
  lede: string;
  step: string;
  h2: string;
  hint: string;
  picker: {
    placeholder: string;
    searchLabel: string;
    searchPlaceholder: string;
    clear: string;
    listLabel: string;
    available: string;
    ofTotal: string;
    empty: string;
  };
  selectedLabel: string;
  noneSelected: string;
  submit: string;
  submitDisabled: string;
  opensNewTab: string;
  help: { eyebrow: string; title: string; body: string; whatsapp: string; call: string };
  note: { title: string; body: string };
};

export const COPY: Record<Lang, FormsCopy> = {
  es: {
    langLabel: "Idioma",
    nav: [
      { href: "/", label: "Inicio" },
      { href: "/tratamientos/", label: "Tratamientos" },
      { href: "/sobre/", label: "Especialista" },
      { href: "/el-club-real-aesthetic/", label: "El Club" },
      { href: "/financiacion/", label: "Financiación" },
      { href: "/forms/", label: "Formularios", active: true },
      { href: "/contacto/", label: "Contacto" },
    ],
    cta: { href: "/reservar/", label: "Reservar" },
    pretitle: "Formularios para pacientes",
    title: ["Todo lo que necesitas, ", "en un solo lugar."],
    lede: "Busca tu formulario en la lista, selecciónalo y pulsa el botón para completarlo en línea. Puedes completar tantos como necesites: cada uno se abre en una pestaña nueva.",
    step: "01 — Selecciona tu formulario",
    h2: "Encuentra tu formulario",
    hint: "Escribe una palabra clave — «prp», «facial», «láser», «clínica» — para filtrar la lista.",
    picker: {
      placeholder: "Selecciona un formulario",
      searchLabel: "Buscar formularios",
      searchPlaceholder: "Escribe para buscar…",
      clear: "Borrar",
      listLabel: "Formularios disponibles",
      available: "formularios disponibles",
      ofTotal: "de",
      empty: "No encontramos formularios que coincidan con tu búsqueda.",
    },
    selectedLabel: "Formulario seleccionado",
    noneSelected: "Aún no has seleccionado ningún formulario.",
    submit: "Completar formulario",
    submitDisabled: "Selecciona un formulario de la lista para continuar.",
    opensNewTab: "Se abre en una pestaña nueva. Vuelve aquí para completar otro formulario.",
    help: {
      eyebrow: "¿Necesitas ayuda?",
      title: "Te acompañamos en cada paso.",
      body: "Si no encuentras tu formulario o tienes dudas antes de firmarlo, escríbenos por WhatsApp y te respondemos el mismo día en horario de clínica.",
      whatsapp: "WhatsApp",
      call: "Llamar",
    },
    note: {
      title: "Confidencialidad",
      body: "Tus respuestas se envían de forma segura a nuestro equipo clínico y se tratan según las normas de privacidad aplicables (HIPAA).",
    },
  },
  en: {
    langLabel: "Language",
    nav: [
      { href: "/en/", label: "Home" },
      { href: "/procedures/", label: "Treatments" },
      { href: "/about/", label: "Practitioner" },
      { href: "/the-real-aesthetic-club/", label: "The Club" },
      { href: "/financing/", label: "Financing" },
      { href: "/forms/", label: "Forms", active: true },
      { href: "/contact/", label: "Contact" },
    ],
    cta: { href: "/book/", label: "Book" },
    pretitle: "Patient forms",
    title: ["Everything you need, ", "in one place."],
    lede: "Search the list, select your form and press the button to fill it out online. Complete as many as you need — each one opens in a new tab.",
    step: "01 — Select your form",
    h2: "Find your form",
    hint: "Type a keyword — “prp”, “facial”, “laser”, “clinic” — to filter the list.",
    picker: {
      placeholder: "Select a form",
      searchLabel: "Search forms",
      searchPlaceholder: "Type to search…",
      clear: "Clear",
      listLabel: "Available forms",
      available: "forms available",
      ofTotal: "of",
      empty: "No forms match your search.",
    },
    selectedLabel: "Selected form",
    noneSelected: "You haven't selected a form yet.",
    submit: "Fill Out Form",
    submitDisabled: "Select a form from the list to continue.",
    opensNewTab: "Opens in a new tab. Come back here to complete another form.",
    help: {
      eyebrow: "Need help?",
      title: "We're with you at every step.",
      body: "If you can't find your form or have questions before signing, message us on WhatsApp and we'll reply the same day during clinic hours.",
      whatsapp: "WhatsApp",
      call: "Call",
    },
    note: {
      title: "Confidentiality",
      body: "Your answers are sent securely to our clinical team and handled under the applicable privacy standards (HIPAA).",
    },
  },
};
