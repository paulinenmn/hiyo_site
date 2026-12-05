import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Galerie from "@/components/Galerie";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Galerie — Hiyo",
};

const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

/** Every image in public/galerie, sorted by file name (name them 01.jpg, 02.jpg… to choose the order). */
function galleryPhotos(): string[] {
  const dir = path.join(process.cwd(), "public", "galerie");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/galerie/${encodeURIComponent(f)}`);
}

export default function GaleriePage() {
  return (
    <PageTransition>
      <main>
        <Galerie photos={galleryPhotos()} />
      </main>
    </PageTransition>
  );
}
