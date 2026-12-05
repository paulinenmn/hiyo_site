import { ReactNode, ViewTransition } from "react";

/* Wrap each page's content (in page.tsx, not the layout) so it swipes in/out when a link
   tagged with transitionTypes={["nav-forward"]} or {["nav-back"]} is followed.
   The animations themselves are in globals.css (.nav-forward / .nav-back). */
const DIRECTIONS = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={DIRECTIONS} exit={DIRECTIONS} default="none">
      {children}
    </ViewTransition>
  );
}
