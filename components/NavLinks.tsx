import Link from "next/link";

export const NAV = {
  fr: ["Accueil", "Prestations", "Galerie", "Informations", "FAQ", "Réservation"],
  en: ["Home", "Services", "Gallery", "Information", "FAQ", "Booking"],
} as const;

// Same order as the labels above. "#" = page not built yet.
const HREFS = ["/", "/prestations", "/galerie", "/informations", "/faq", "/reservation"];

export default function NavLinks({ lang }: { lang: keyof typeof NAV }) {
  return (
    <div className="flex items-center">
      {NAV[lang].map((label, i) => (
        <span key={label} className="flex items-center">
          {i > 0 && <span className="text-banner mx-3 text-xs select-none">|</span>}
          <Link href={HREFS[i]} className="text-banner text-xs uppercase tracking-[2.5px]">
            {label}
          </Link>
        </span>
      ))}
    </div>
  );
}
