"use client";
import PageFrame, { Lang, px } from "@/components/PageFrame";

const TITLE = { fr: "Galerie.", en: "Gallery." } as const;

const SQUARE = 243; // Figma size of one photo square
const GAP = 24.5;
const MIN_SQUARES = 10; // the design shows 2 rows of 5

/* One horizontal strip of photo squares. The track holds the squares twice and
   slides by half its width, so the loop is seamless. `offset` is the strip's
   starting shift in Figma px, as placed in the design. */
function Strip({
  photos,
  top,
  offset,
  direction,
}: {
  photos: (string | null)[];
  top: string;
  offset: number;
  direction: "left" | "right";
}) {
  return (
    <div className="absolute overflow-hidden" style={{ left: "6.9%", right: "7%", top, height: px(SQUARE) }}>
      <div className={`flex w-max strip-${direction}`} style={{ marginLeft: px(offset) }}>
        {[...photos, ...photos].map((src, i) => (
          <div
            key={i}
            className="shrink-0 bg-banner"
            style={{ width: px(SQUARE), height: px(SQUARE), marginRight: px(GAP) }}
            aria-hidden={i >= photos.length} // second copy is only there for the loop
          >
            {src && <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/** `photos`: URLs of the images in /public/galerie (empty squares fill the rest). */
export default function Galerie({ photos }: { photos: string[] }) {
  const squares: (string | null)[] = [...photos];
  while (squares.length < MIN_SQUARES) squares.push(null);
  const half = Math.ceil(squares.length / 2);

  return (
    <PageFrame number="02" back="/prestations" next="/informations">
      {(lang: Lang) => (
        <>
          <Strip photos={squares.slice(0, half)} top="14.8%" offset={-27} direction="left" />
          <Strip photos={squares.slice(half)} top="45.5%" offset={24} direction="right" />

          <h1
            className="absolute font-bold italic uppercase text-banner whitespace-nowrap"
            style={{ left: "7%", top: "81.4%", fontSize: px(137), lineHeight: 1 }}
          >
            {TITLE[lang]}
          </h1>
        </>
      )}
    </PageFrame>
  );
}
