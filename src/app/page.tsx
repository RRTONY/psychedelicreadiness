import type { Metadata } from "next";
import { SITE_OPEN_GRAPH } from "@/lib/site-open-graph";
import { PsychedelicReadinessIndex } from "@/components/pri/psychedelic-readiness-index";

// Ported from legacy client/src/pages/pri/PsychedelicReadinessIndex.tsx —
// see that component file for the full port-note on what changed. Fully
// stateful (a single state machine drives the whole page), so this route
// is just metadata plus the client-island mount point.
export const metadata: Metadata = {
  title: "Psychedelic Readiness Index",
  description:
    "An educational guide to psychedelic risks, medication interactions, and questions to discuss with a clinician.",
  alternates: { canonical: "/" },
  openGraph: { ...SITE_OPEN_GRAPH, url: "/" },
};

// The safety hold was released on 2026-12-08 (owner, Tony: #webmaster ts 1796706922.169539).
// Every `?m=` deep link, ibogaine included, opens the index; the one-time waiver in the client
// island is shown before a medicine card or the assessment opens.
export default function HomePage() {
  return <PsychedelicReadinessIndex />;
}
