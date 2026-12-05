import type { Metadata } from "next";
import Faq from "@/components/Faq";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "FAQ — Hiyo",
};

export default function FaqPage() {
  return (
    <PageTransition>
      <main>
        <Faq />
      </main>
    </PageTransition>
  );
}
