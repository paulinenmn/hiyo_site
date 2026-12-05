"use client";
import { CSSProperties } from "react";
import PageFrame, { Lang, Spark, px } from "@/components/PageFrame";

type Item = { name: string; price: string; desc: string };

// "\n" in desc = line break as in the Figma design.
export const CONTENT = {
  fr: {
    title: "Prestation.",
    supplement: "(Supplément)",
    services: [
      { name: "Extension d’ongles", price: "50", desc: "Allongement des ongles au gel" },
      { name: "Gainage", price: "40", desc: "Renfort au gel des ongles naturels" },
      { name: "Vernis semi-permanent", price: "30", desc: "Vernis longue tenue jusqu’à 4 semaines" },
      { name: "Remplissage", price: "40", desc: "Entretien comblant la repousse de l’ongle\n(Gainage/Extension)" },
      { name: "Dépose", price: "30", desc: "Retour aux ongles naturels" },
      { name: "Réparation d’ongle(s)", price: "10", desc: "Ongle cassé ? Ongle réparé. (1 à 2 max)" },
    ],
    nailArt: [
      { name: "Un peu", price: "05", desc: "Décor sur 1–2 ongles, détails simples et\ndiscrets" },
      { name: "Beaucoup", price: "10", desc: "Décor sur plusieurs ongles, un peu plus\ntravaillé" },
      { name: "Passionnément", price: "15", desc: "Décor sur tous les ongles avec détails et\neffets spéciaux" },
      { name: "Aveuglément", price: "20", desc: "Décor complet sur tous les ongles,\ndesign travaillé" },
    ],
  },
  en: {
    title: "Services.",
    supplement: "(Extra)",
    services: [
      { name: "Nail extensions", price: "50", desc: "Nail lengthening with gel" },
      { name: "Gel overlay", price: "40", desc: "Gel reinforcement of natural nails" },
      { name: "Semi-permanent polish", price: "30", desc: "Long-lasting polish, up to 4 weeks" },
      { name: "Infill", price: "40", desc: "Maintenance filling the nail regrowth\n(Overlay/Extension)" },
      { name: "Removal", price: "30", desc: "Back to natural nails" },
      { name: "Nail repair", price: "10", desc: "Broken nail? Nail repaired. (1 to 2 max)" },
    ],
    nailArt: [
      { name: "A little", price: "05", desc: "Decoration on 1–2 nails, simple and\nsubtle details" },
      { name: "A lot", price: "10", desc: "Decoration on several nails, a bit more\nelaborate" },
      { name: "Passionately", price: "15", desc: "Decoration on all nails with details and\nspecial effects" },
      { name: "Blindly", price: "20", desc: "Full decoration on all nails,\nelaborate design" },
    ],
  },
} as const;

const BAND = { top: 12.8, height: 12.6, width: 37.7 }; // % of the section

function Title({ text, className }: { text: string; className: string }) {
  return (
    <h1
      className={`absolute flex items-center font-bold italic whitespace-nowrap ${className}`}
      style={{
        left: "12.4%",
        top: `${BAND.top}%`,
        height: `${BAND.height}%`,
        fontSize: px(145),
        lineHeight: 1,
      }}
    >
      {text}
    </h1>
  );
}

function PriceList({ items, style }: { items: readonly Item[]; style: CSSProperties }) {
  return (
    <ul className="absolute text-banner" style={style}>
      {items.map((item) => (
        <li key={item.name} style={{ marginBottom: px(13) }}>
          <div className="flex justify-between items-center" style={{ lineHeight: px(34) }}>
            <span className="font-semibold uppercase" style={{ fontSize: px(22), letterSpacing: "0.14em" }}>
              {item.name}
            </span>
            <span style={{ fontSize: px(23), letterSpacing: "0.1em" }}>{item.price}</span>
          </div>
          <p
            className="italic font-light whitespace-pre-line"
            style={{ fontSize: px(20), lineHeight: px(31), marginTop: px(2), paddingLeft: px(17) }}
          >
            {item.desc}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Prestations() {
  return (
    <PageFrame number="01" back="/" next="/galerie">
      {(lang: Lang) => {
        const t = CONTENT[lang];
        return (
          <>
            {/* ══════════════ SPARKS ══════════════ */}
            <Spark style={{ left: "82.6%", top: "-0.5%", width: "6%", height: "17%" }} />
            <Spark style={{ left: "86.8%", top: "11%", width: "6.1%", height: "17.7%" }} />

            {/* ══════════════ TITLE ══════════════ */}
            {/* Navy band from the left edge; the title is cream where it overlaps the band, navy elsewhere */}
            <div
              className="absolute bg-banner"
              style={{ left: 0, top: `${BAND.top}%`, width: `${BAND.width}%`, height: `${BAND.height}%` }}
            />
            <Title text={t.title} className="text-banner" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: `inset(${BAND.top}% ${100 - BAND.width}% ${100 - BAND.top - BAND.height}% 0)`,
              }}
              aria-hidden
            >
              <Title text={t.title} className="text-back" />
            </div>

            {/* ══════════════ SERVICES (left column) ══════════════ */}
            <PriceList items={t.services} style={{ left: "13.75%", top: "31.7%", width: "32.5%" }} />

            {/* Column divider */}
            <div className="absolute w-px bg-banner/50" style={{ left: "50.1%", top: "36.6%", height: "33.4%" }} />

            {/* ══════════════ NAIL ART (right column) ══════════════ */}
            <div className="absolute text-banner" style={{ left: "54.1%", top: "25.2%" }}>
              <p className="font-bold uppercase" style={{ fontSize: px(32), lineHeight: px(34), letterSpacing: "0.12em" }}>
                + Nail-art
              </p>
              <p className="italic uppercase" style={{ fontSize: px(14), lineHeight: 1, marginLeft: px(57) }}>
                {t.supplement}
              </p>
            </div>
            <PriceList items={t.nailArt} style={{ left: "54.7%", top: "31.7%", width: "33.3%" }} />

            {/* ══════════════ BOTTOM BAR ══════════════ */}
            <p
              className="absolute font-bold italic uppercase text-banner/45"
              style={{ left: "7.2%", top: "93.3%", fontSize: px(24), letterSpacing: "0.06em" }}
            >
              Nancy 48.6921, 6.1844
            </p>
          </>
        );
      }}
    </PageFrame>
  );
}
