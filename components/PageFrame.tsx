"use client";
import { CSSProperties, ReactNode, useState } from "react";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";

export type Lang = "fr" | "en";

/* Inner pages are drawn from ~1520×1072 Figma frames. `px(n)` is a Figma pixel
   size, scaled so the whole frame fits the window (positions use % instead). */
export const px = (n: number) => `calc(var(--s) * ${n})`;

/* 4-pointed star, stretched to whatever box it's given. */
export function Spark({ style }: { style: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 68.493 68.493"
      preserveAspectRatio="none"
      className="absolute text-banner"
      style={style}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M34.464 10.272 34.047 0l-.297 10.276c-.372 12.855-10.627 23.231-23.478 23.753L0 34.446l10.276.297c12.855.372 23.231 10.627 23.753 23.478l.417 10.272.297-10.276c.372-12.855 10.627-23.231 23.478-23.753l10.272-.417-10.276-.297c-12.856-.373-23.232-10.628-23.753-23.478Z"
      />
    </svg>
  );
}

function SideLink({
  href,
  label,
  left,
  direction,
}: {
  href?: string;
  label: string;
  left: string;
  direction: "nav-forward" | "nav-back";
}) {
  const className = "absolute text-banner uppercase select-none";
  const style = { left, top: "50%", transform: "translate(-50%, -50%)", fontSize: px(19) };
  // No href = the page it should lead to isn't built yet.
  return href ? (
    <Link href={href} transitionTypes={[direction]} className={className} style={style}>
      {label}
    </Link>
  ) : (
    <span className={className} style={style}>
      {label}
    </span>
  );
}

interface PageFrameProps {
  /** Big vertical number in the bottom-right corner, e.g. "01". */
  number: string;
  back?: string;
  next?: string;
  /** Hide NEXT entirely (e.g. a page whose design has none). */
  hideNext?: boolean;
  children: (lang: Lang) => ReactNode;
}

export default function PageFrame({ number, back, next, hideNext, children }: PageFrameProps) {
  const [lang, setLang] = useState<Lang>("fr");

  return (
    <section
      className="relative w-full overflow-hidden bg-back"
      style={
        {
          height: "100vh",
          minHeight: "640px",
          "--s": "min(calc(100vw / 1520), calc(max(100vh, 640px) / 1072))",
        } as CSSProperties
      }
    >
      {/* ── Grid lines ── */}
      <div className="absolute inset-x-0 h-px bg-banner/25" style={{ top: "7.8%" }} />
      <div className="absolute inset-x-0 h-px bg-banner/25" style={{ top: "92.2%" }} />
      <div className="absolute inset-y-0 w-px bg-banner/25" style={{ left: "6.9%" }} />
      <div className="absolute inset-y-0 w-px bg-banner/25" style={{ left: "93%" }} />

      {children(lang)}

      {/* ── Nav ── */}
      <nav
        className="absolute inset-x-0 flex items-center justify-between"
        style={{ top: 0, height: "7.8%", paddingInline: "calc(6.9% + 20px)" }}
      >
        <NavLinks lang={lang} />
        <button
          onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          className="text-banner text-xs tracking-[2px] uppercase select-none cursor-pointer"
        >
          [{lang === "fr" ? "ENG" : "FR"}]
        </button>
      </nav>

      <SideLink href={back} label="Back" left="3.55%" direction="nav-back" />
      {!hideNext && <SideLink href={next} label="Next" left="96.6%" direction="nav-forward" />}

      {/* ── Social links ── */}
      <div
        className="absolute text-banner text-right"
        style={{ left: 0, width: "6.4%", bottom: "8.6%", fontSize: px(15), lineHeight: px(25), letterSpacing: "0.2em" }}
      >
        {["IG", "FB", "TT", "X"].map((s) => (
          <div key={s}>[{s}]</div>
        ))}
      </div>

      {/* ── Page number, reading bottom-to-top in the bottom-right grid corner ── */}
      <div
        className="absolute font-bold italic text-banner/40 select-none"
        style={{
          right: "7%",
          bottom: "7.8%",
          fontSize: px(115),
          lineHeight: 0.8,
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
        }}
        aria-hidden
      >
        {number}
      </div>
    </section>
  );
}
