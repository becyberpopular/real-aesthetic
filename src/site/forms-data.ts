/**
 * The 25 patient surveys hosted on the clinic's form platform.
 * Names are the exact titles shown to patients (mixed Spanish/English on purpose);
 * `url` is the live survey link opened in a new tab from /forms.
 */
export type PatientForm = {
  name: string;
  url: string;
};

export const PATIENT_FORMS: PatientForm[] = [
  {
    name: "CLINIC POLICIES",
    url: "https://api.becyberpopular.com/widget/survey/wQKEeIpscaOFTKyS9vUi",
  },
  {
    name: "CONSENT PÉPTIDES SPAN",
    url: "https://api.becyberpopular.com/widget/survey/O8Cq0A7d3nN9gOunGXRt",
  },
  {
    name: "Consentimiento - FUSIÓN POR LEVAGE",
    url: "https://api.becyberpopular.com/widget/survey/Pwgom7tCaKw05KRkWzA9",
  },
  {
    name: "CONSENTIMIENTO INFORMADO PARA PRP (PLASMA RICO EN PLAQUETAS)",
    url: "https://api.becyberpopular.com/widget/survey/x4hqhOIArI6mdv24vXAn",
  },
  {
    name: "GENERAL CONSENT FOR LASER TREATMENTS (FOTONA SP DYNAMIS)",
    url: "https://api.becyberpopular.com/widget/survey/73fA92yy62h4x8btB9Aa",
  },
  {
    name: "Historia Clínica · Bilingüe",
    url: "https://api.becyberpopular.com/widget/survey/5c4H5i3yn9FLoZoO6ND2",
  },
  {
    name: "INFORMED CONSENT FOR BLOOD DRAW (PHLEBOTOMY)",
    url: "https://api.becyberpopular.com/widget/survey/LmaNAnazUm8uurutVVpb",
  },
  {
    name: "INFORMED CONSENT FOR BOTULINUM TOXIN TREATMENTS",
    url: "https://api.becyberpopular.com/widget/survey/SheGCSmT4bhxdhphSd3Q",
  },
  {
    name: "INFORMED CONSENT FOR DERMAL FILLERS & BIOSTIMULATORS",
    url: "https://api.becyberpopular.com/widget/survey/0kNip9rzPgMevKfuYUwX",
  },
  {
    name: "INFORMED CONSENT FOR IV THERAPY",
    url: "https://api.becyberpopular.com/widget/survey/rDyRXvIhywyfDZGhRh5R",
  },
  {
    name: "INFORMED CONSENT FOR MANUAL FACIAL TREATMENTS",
    url: "https://api.becyberpopular.com/widget/survey/oT7aJBXYIZbCUwi5dViQ",
  },
  {
    name: "Informed Consent for Manual Facial Treatments",
    url: "https://api.becyberpopular.com/widget/survey/fMfORNUS4vrr7XaoR8yy",
  },
  {
    name: "INFORMED CONSENT FOR MESOTHERAPY",
    url: "https://api.becyberpopular.com/widget/survey/9BnfLyFHnNCXNh8wwzxQ",
  },
  {
    name: "INFORMED CONSENT FOR MICRONEEDLING",
    url: "https://api.becyberpopular.com/widget/survey/alrWCC0uDoRRHLx69J35",
  },
  {
    name: "INFORMED CONSENT FOR PDRN & EXOSOME THERAPY",
    url: "https://api.becyberpopular.com/widget/survey/vJWdrR1J7fbSLCqvASQN",
  },
  {
    name: "Informed Consent for Peptide Therapy ENG",
    url: "https://api.becyberpopular.com/widget/survey/ks66z2ISeyBj8gnjv9JB",
  },
  {
    name: "INFORMED CONSENT FOR PRF (PLATELET-RICH FIBRIN) TREATMENT",
    url: "https://api.becyberpopular.com/widget/survey/FXd7gvcLDdD7OncxjIWr",
  },
  {
    name: "INTENSE PULSED LIGHT INFORMED CONSENT BOOKLET",
    url: "https://api.becyberpopular.com/widget/survey/M8fNmsZSPobkLcAmlR9K",
  },
  {
    name: "LEVAGE FUSION ENG Consent Form",
    url: "https://api.becyberpopular.com/widget/survey/ZmvD9ggI5WnsGdi3VYgz",
  },
  {
    name: "LYMPHATIC DRAINAGE MASSAGE INFORMED CONSENT",
    url: "https://api.becyberpopular.com/widget/survey/s51FwNGCAxAbb5Unh4Yv",
  },
  {
    name: "MASSAGE THERAPY & BODYWORK INFORMED CONSENT",
    url: "https://api.becyberpopular.com/widget/survey/IKzleiKM8WbTnQGb9W2t",
  },
  {
    name: "PARENTAL CONSENT & AUTHORIZATION FOR IV THERAPY – MINOR",
    url: "https://api.becyberpopular.com/widget/survey/UzeY7nxmCrfpzV15M6VS",
  },
  {
    name: "Patient Information & HIPAA Privacy Authorization Form",
    url: "https://api.becyberpopular.com/widget/survey/jc1VHxNUI8ge3umYBewK",
  },
  {
    name: "Platelet Rich Plasma PRP Consent",
    url: "https://api.becyberpopular.com/widget/survey/s54hH6JbB2SrupGpyjUI",
  },
  {
    name: "POLÍTICAS DE LA CLÍNICA",
    url: "https://api.becyberpopular.com/widget/survey/uSgjOU2wrLiWEluOlKKG",
  },
];

/** Case- and accent-insensitive haystack so "clinica" matches "Historia Clínica · Bilingüe". */
export function normalizeFormText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
