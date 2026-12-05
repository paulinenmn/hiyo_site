"use client";
import { useEffect, useRef, useState } from "react";
import PageFrame, { Lang, Spark, px } from "@/components/PageFrame";
import { CONTENT as PRICES } from "@/components/Prestations";

const CONTENT = {
  fr: {
    title: "Réservation",
    service: "Prestation",
    dateTime: "Date & horaire",
    nailArt: "Nail-art ?",
    none: "Aucun",
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    months: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
  },
  en: {
    title: "Booking",
    service: "Service",
    dateTime: "Date & time",
    nailArt: "Nail-art?",
    none: "None",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
} as const;

/* PLACEHOLDER availability — the same slots every day, laid out like the design
   (null = "–", no slot). Replace with real availability once bookings are wired up. */
const SLOTS = ["10:00", "11:00", null, "14:00", "15:00", null, null];
const DAYS_SHOWN = 5;

/** The next DAYS_SHOWN days starting tomorrow, Sundays skipped. */
function upcomingDays(): Date[] {
  const days: Date[] = [];
  const d = new Date();
  while (days.length < DAYS_SHOWN) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d));
  }
  return days;
}

const ROW = 63.5; // Figma row height of the two choice lists

/* Choice list that scrolls inside a fixed height, with the thin custom scrollbar
   from the design on its right. The selected item is shown in [brackets]. */
function ChoiceList({
  items,
  visible,
  selected,
  onSelect,
}: {
  items: readonly string[];
  visible: number;
  selected: number | null;
  onSelect: (i: number) => void;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [thumb, setThumb] = useState({ top: 0, height: 100 }); // % of the track

  const updateThumb = () => {
    const el = ref.current;
    if (!el) return;
    const height = (el.clientHeight / el.scrollHeight) * 100;
    const top = (el.scrollTop / el.scrollHeight) * 100;
    setThumb({ top, height });
  };
  useEffect(updateThumb, [items]);

  return (
    <div className="relative">
      <ul
        ref={ref}
        onScroll={updateThumb}
        className="no-scrollbar overflow-y-auto"
        style={{ height: px(ROW * visible) }}
      >
        {items.map((item, i) => (
          <li key={item} className="flex items-center justify-center" style={{ height: px(ROW) }}>
            <button
              onClick={() => onSelect(i)}
              aria-pressed={selected === i}
              className="uppercase cursor-pointer hover:opacity-70"
              style={{ fontSize: px(19), letterSpacing: "0.2em" }}
            >
              {selected === i ? `[${item}]` : item}
            </button>
          </li>
        ))}
      </ul>
      {/* Custom scrollbar (only when the list overflows) */}
      {thumb.height < 100 && (
        <div
          className="absolute right-0 bg-banner/30"
          style={{ top: px(22), bottom: px(22), width: px(3) }}
          aria-hidden
        >
          <div
            className="absolute inset-x-0 bg-banner"
            style={{ top: `${thumb.top}%`, height: `${thumb.height}%` }}
          />
        </div>
      )}
    </div>
  );
}

type Slot = { day: number; time: string };

function Booking({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  const services = PRICES[lang].services.map((s) => s.name);
  const nailArts = [t.none, ...PRICES[lang].nailArt.map((n) => n.name)];

  const [service, setService] = useState<number | null>(null);
  const [nailArt, setNailArt] = useState(0); // 0 = none
  const [slot, setSlot] = useState<Slot | null>(null);
  // Dates are computed after mount so server and browser render the same HTML.
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => setDays(upcomingDays()), []);

  const heading = "absolute font-bold italic uppercase text-banner whitespace-nowrap";
  const headingStyle = { top: "16.3%", fontSize: px(32), lineHeight: px(40), letterSpacing: "0.1em" };

  return (
    <div className="text-banner">
      {/* ══════════════ LEFT: SERVICE + NAIL ART ══════════════ */}
      <h2 className={heading} style={{ ...headingStyle, left: "23.5%", transform: "translateX(-50%)" }}>
        {t.service}
      </h2>
      <div className="absolute" style={{ left: "10.3%", width: "26.4%", top: "24.3%" }}>
        <ChoiceList items={services} visible={5} selected={service} onSelect={setService} />
      </div>

      <div className="absolute h-px bg-banner" style={{ left: "16.5%", width: "13.9%", top: "57.3%" }} />
      <h3
        className="absolute font-bold uppercase whitespace-nowrap"
        style={{ left: "23.5%", top: "60%", transform: "translateX(-50%)", fontSize: px(20), lineHeight: px(34), letterSpacing: "0.15em" }}
      >
        {t.nailArt}
      </h3>
      <div className="absolute" style={{ left: "10.3%", width: "26.4%", top: "64.9%" }}>
        <ChoiceList items={nailArts} visible={3} selected={nailArt} onSelect={setNailArt} />
      </div>

      {/* Column divider */}
      <div className="absolute w-px bg-banner" style={{ left: "39.5%", top: "15.7%", height: "68.5%" }} />

      {/* ══════════════ RIGHT: DATE & TIME ══════════════ */}
      <h2 className={heading} style={{ ...headingStyle, left: "42.7%" }}>
        {t.dateTime}
      </h2>
      <div className="absolute flex" style={{ left: "42.7%", top: "28.6%", gap: px(24) }}>
        {days.map((date, d) => (
          <div key={date.toDateString()} className="flex flex-col items-center whitespace-nowrap">
            <p className="font-bold uppercase" style={{ fontSize: px(20), lineHeight: px(28), letterSpacing: "0.3em" }}>
              {t.days[date.getDay()]}
            </p>
            <p
              className="uppercase"
              style={{ fontSize: px(16), lineHeight: px(26), letterSpacing: "0.3em", marginBottom: px(29) }}
            >
              {String(date.getDate()).padStart(2, "0")} {t.months[date.getMonth()]}
            </p>
            {SLOTS.map((time, r) => {
              const isSelected = slot?.day === d && slot.time === time;
              return (
                <div key={r} className="flex items-center" style={{ height: px(55) }}>
                  {time ? (
                    <button
                      onClick={() => setSlot(isSelected ? null : { day: d, time })}
                      aria-pressed={isSelected}
                      className={`cursor-pointer ${isSelected ? "font-semibold text-banner" : "font-light text-banner/75 hover:text-banner"}`}
                      style={{ fontSize: px(18), letterSpacing: "0.15em" }}
                    >
                      [{time}]
                    </button>
                  ) : (
                    <span className="text-banner/60" style={{ fontSize: px(18) }}>
                      –
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Reservation() {
  return (
    <PageFrame number="05" back="/faq" hideNext>
      {(lang: Lang) => (
        <>
          {/* ══════════════ SPARKS ══════════════ */}
          <Spark style={{ left: "66.9%", top: "0%", width: "4.6%", height: "15.7%" }} />
          <Spark style={{ left: "72.5%", top: "3.7%", width: "2.3%", height: "7.9%" }} />
          <Spark style={{ left: "11.5%", top: "87%", width: "2.3%", height: "10.2%" }} />

          <Booking lang={lang} />

          {/* ══════════════ BIG TITLE, cut off by the bottom edge ══════════════ */}
          <h1
            className="absolute font-bold italic text-banner whitespace-nowrap select-none"
            style={{ left: "25.9%", top: "90.9%", fontSize: px(150), lineHeight: 1 }}
          >
            {CONTENT[lang].title}
          </h1>
        </>
      )}
    </PageFrame>
  );
}
