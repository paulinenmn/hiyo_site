import type { Metadata } from "next";
import Reservation from "@/components/Reservation";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Réservation — Hiyo",
};

export default function ReservationPage() {
  return (
    <PageTransition>
      <main>
        <Reservation />
      </main>
    </PageTransition>
  );
}
