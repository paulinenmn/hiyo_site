"use client";
import { CSSProperties, ReactNode } from "react";
import PageFrame, { Lang, Spark, px } from "@/components/PageFrame";

const EMAIL = "hiyo.ongles@gmail.com";
const INSTAGRAM = "hiyonails";

const CONTENT = {
  fr: {
    title: "Informations",
    heading: "À SAVOIR, L’ESSENTIEL, IMPORTANT",
    location: ["Localisation", "Nancy"],
    hours: ["Horaires", "Lundi au vendredi : 10h à 17h", "Samedi : sur RDV exceptionnel"],
    organisation: "Organisation",
    rules: [
      "Prise de RDV obligatoire",
      "Accompagnateur non autorisé",
      "Règlement uniquement en espèces\nou PayPal à la fin de la prestation",
    ],
    note: "(Prévoir l’appoint en cas de paiement par espèces)",
    contact: ["Me contacter", "Mail", "Message Instagram"],
  },
  en: {
    title: "Information",
    heading: "TO KNOW, THE ESSENTIALS, IMPORTANT",
    location: ["Location", "Nancy"],
    hours: ["Opening hours", "Monday to Friday: 10am to 5pm", "Saturday: exceptional appointments only"],
    organisation: "Good to know",
    rules: [
      "Appointment required",
      "No accompanying persons",
      "Payment in cash only\nor PayPal at the end of the appointment",
    ],
    note: "(Please bring exact change if paying cash)",
    contact: ["Contact me", "Email", "Instagram message"],
  },
} as const;

/* One label/value row: label right-aligned against the 24.3% mark, value from 26.7%. */
function Row({ top, label, children }: { top: string; label: string; children: ReactNode }) {
  return (
    <div className="absolute inset-x-0 flex text-banner uppercase" style={{ top }}>
      <h2
        className="shrink-0 text-right font-bold"
        style={{ width: "24.3%", fontSize: px(22), lineHeight: px(38), letterSpacing: "0.15em" }}
      >
        {label}
      </h2>
      <div style={{ marginLeft: "2.4%", fontSize: px(21), lineHeight: px(38) }}>{children}</div>
    </div>
  );
}

/* Big italic title word; `outline` draws only its contour. */
function BigWord({ text, outline, style }: { text: string; outline?: boolean; style: CSSProperties }) {
  return (
    <div
      className="absolute font-bold italic whitespace-nowrap text-banner select-none"
      style={{
        fontSize: px(115),
        lineHeight: 1,
        ...(outline && { color: "transparent", WebkitTextStroke: "1.5px #162A46" }),
        ...style,
      }}
      aria-hidden={outline}
    >
      {text}
    </div>
  );
}

export default function Informations() {
  return (
    <PageFrame number="03" back="/galerie" next="/faq">
      {(lang: Lang) => {
        const t = CONTENT[lang];
        return (
          <>
            {/* ══════════════ TITLES ══════════════ */}
            {/* Solid title cut off by the top edge, outlined echo cut off by the bottom edge */}
            <h1 className="contents">
              <BigWord text={`${t.title}.`} style={{ left: "10.2%", top: px(-72) }} />
            </h1>
            <BigWord text={t.title} outline style={{ left: "42.8%", top: "92.4%" }} />

            {/* ══════════════ HEADING ══════════════ */}
            <p
              className="absolute font-bold text-banner whitespace-nowrap"
              style={{ left: "7.9%", top: "13.2%", fontSize: px(48), lineHeight: 1, letterSpacing: "0.1em" }}
            >
              {t.heading}
            </p>
            <div className="absolute h-px bg-banner/50" style={{ left: "12.6%", width: "60.1%", top: "19.9%" }} />

            {/* ══════════════ SPARKS + DIVIDER ══════════════ */}
            <Spark style={{ left: "89.9%", top: "24.1%", width: "6.4%", height: "12.2%" }} />
            <div className="absolute h-px bg-banner/70" style={{ left: "17.9%", width: "64.4%", top: "67.4%" }} />
            <Spark style={{ left: "76.4%", top: "59.3%", width: "6.3%", height: "16.3%" }} />

            {/* ══════════════ ROWS ══════════════ */}
            <Row top="26.2%" label={t.location[0]}>
              {t.location[1]}
            </Row>

            <Row top="35.9%" label={t.hours[0]}>
              <p>{t.hours[1]}</p>
              <p>{t.hours[2]}</p>
            </Row>

            <Row top="45.3%" label={t.organisation}>
              <ul>
                {t.rules.map((rule) => (
                  // Hanging indent: wrapped lines line up after the "+ "
                  <li
                    key={rule}
                    className="whitespace-pre-line"
                    style={{ paddingLeft: px(26), textIndent: px(-26) }}
                  >
                    +&nbsp;&nbsp;{rule}
                  </li>
                ))}
              </ul>
              <p className="italic" style={{ fontSize: px(19), lineHeight: px(30) }}>
                {t.note}
              </p>
            </Row>

            <Row top="75.3%" label={t.contact[0]}>
              <p>
                {t.contact[1]} →{" "}
                <a href={`mailto:${EMAIL}`} className="hover:underline">
                  {EMAIL}
                </a>
              </p>
              <p>
                {t.contact[2]} →{" "}
                <a
                  href={`https://www.instagram.com/${INSTAGRAM}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @{INSTAGRAM}
                </a>
              </p>
            </Row>
          </>
        );
      }}
    </PageFrame>
  );
}
