import type { Metadata } from "next";
import Informations from "@/components/Informations";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Informations — Hiyo",
};

export default function InformationsPage() {
  return (
    <PageTransition>
      <main>
        <Informations />
      </main>
    </PageTransition>
  );
}
