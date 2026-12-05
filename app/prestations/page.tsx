import type { Metadata } from "next";
import Prestations from "@/components/Prestations";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Prestations — Hiyo",
};

export default function PrestationsPage() {
  return (
    <PageTransition>
      <main>
        <Prestations />
      </main>
    </PageTransition>
  );
}
