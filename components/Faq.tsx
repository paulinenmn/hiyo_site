"use client";
import { CSSProperties, ReactNode, useState } from "react";
import PageFrame, { Lang, Spark, px } from "@/components/PageFrame";

/* Answers: fill in `a` and the question becomes clickable (+ / −).
   While `a` is empty the question is shown as plain text, as in the design. */
const CONTENT = {
  fr: {
    questions: [
      { q: "Combien de temps ça dure ?", a: "" },
      { q: "Les ongles ?", a: "" },
      { q: "Entretien ?", a: "" },
      { q: "Médicales ?*", a: "" },
    ],
  },
  en: {
    questions: [
      { q: "How long does it take?", a: "" },
      { q: "About the nails?", a: "" },
      { q: "Aftercare?", a: "" },
      { q: "Medical?*", a: "" },
    ],
  },
} as const;

const TITLE = "F.A.Q";

/* Thin circle of Figma diameter `size`, centred on (left, top). Children are placed
   in % of the circle's box, so dots stay on the outline at any window size. */
function Circle({ left, top, size, children }: { left: string; top: string; size: number; children?: ReactNode }) {
  return (
    <div
      className="absolute rounded-full border border-banner/80"
      style={{ left, top, width: px(size), height: px(size), transform: "translate(-50%, -50%)" }}
      aria-hidden
    >
      {children}
    </div>
  );
}

function Dot({ left, top, size }: { left: string; top: string; size: number }) {
  return (
    <div
      className="absolute rounded-full bg-banner"
      style={{ left, top, width: px(size), height: px(size), transform: "translate(-50%, -50%)" }}
    />
  );
}

/* "F.A.Q" in solid navy, with two outlined copies peeking out above and below. */
function Title() {
  const word = (style: CSSProperties, outline = false) => (
    <span
      className="absolute left-0 top-0 font-bold italic whitespace-nowrap"
      style={{
        ...(outline ? { color: "transparent", WebkitTextStroke: "1.5px #162A46" } : { color: "#162A46" }),
        ...style,
      }}
      aria-hidden={outline}
    >
      {TITLE}
    </span>
  );
  return (
    <h1 className="absolute" style={{ left: "10.55%", top: "43.3%", fontSize: px(143), lineHeight: 1 }}>
      {word({ transform: `translateY(${px(-50)})` }, true)}
      {word({ transform: `translateY(${px(65)})` }, true)}
      {/* Solid copy last so it sits on top; `relative` gives the h1 its size */}
      <span className="relative font-bold italic whitespace-nowrap text-banner">{TITLE}</span>
    </h1>
  );
}

function Questions({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="absolute text-banner" style={{ left: "46%", top: "38.4%", width: "44%" }}>
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        const label = (
          <>
            <span className="inline-block" style={{ width: px(28) }}>
              {isOpen ? "−" : "+"}
            </span>
            {q}
          </>
        );
        return (
          <li key={q} style={{ marginBottom: px(37) }}>
            <h2
              className="font-semibold uppercase"
              style={{ fontSize: px(22), lineHeight: px(34), letterSpacing: "0.15em" }}
            >
              {a ? (
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="uppercase tracking-[inherit] text-left cursor-pointer hover:opacity-70"
                >
                  {label}
                </button>
              ) : (
                label
              )}
            </h2>
            {a && isOpen && (
              <p
                className="italic font-light whitespace-pre-line"
                style={{ fontSize: px(19), lineHeight: px(30), marginTop: px(8), paddingLeft: px(28) }}
              >
                {a}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Faq() {
  return (
    <PageFrame number="04" back="/informations" next="/reservation">
      {(lang: Lang) => (
        <>
          {/* ══════════════ MONOGRAM ══════════════ */}
          {/* TODO: put the "HA" monogram from Figma in /public and add an <img> inside the box */}
          <div
            className="absolute border-banner"
            style={{ left: "7.7%", top: "9.1%", width: px(85), height: px(85), borderWidth: px(3) }}
          />

          {/* ══════════════ CIRCLES ══════════════ */}
          <Circle left="74.9%" top="-0.65%" size={380}>
            <Dot left="6.3%" top="73.4%" size={32} />
            <Dot left="50%" top="100%" size={22} />
          </Circle>
          <Circle left="86.5%" top="80.3%" size={380} />
          <Circle left="87.4%" top="82.4%" size={380} />

          {/* ══════════════ SPARKS ══════════════ */}
          <Spark style={{ left: "20.1%", top: "16%", width: "6.3%", height: "17.4%" }} />
          <Spark style={{ left: "20.1%", top: "67.7%", width: "6.3%", height: "18.1%" }} />

          <Title />
          <Questions key={lang} items={CONTENT[lang].questions} />
        </>
      )}
    </PageFrame>
  );
}
