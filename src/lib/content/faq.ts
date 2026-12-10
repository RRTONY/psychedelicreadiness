import {
  COUNCIL_REMINDER,
  NOT_A_DOCTOR,
  SCORE_CAN_TELL,
} from "./pri-disclaimer";
import { CRISIS_RESOURCES } from "./pri-data";
import { PRIVACY } from "./site-pages";

// The /faq page (2026-11-11). Questions are about how the Index works, not about any substance.
// Every answer is either Tony's approved text (pri-disclaimer.ts) or a fact about
// how the site behaves, checked against the code. Keep it that way: medical answers need the
// clinical reviewer. The same list feeds the page and its FAQPage structured data.

const answersPrivacy = PRIVACY.sections.find(
  (s) => s.title === "Your assessment answers",
)!.paragraphs![0];

export type FaqItem = { question: string; answer: string; link?: { href: string; label: string } };

export const FAQ: readonly FaqItem[] = [
  {
    question: "What is the Psychedelic Readiness Index?",
    answer: `A free assessment by Tony Greenberg: 50+ readiness questions across 6 domains, and profiles of 39 substances. ${SCORE_CAN_TELL.paragraphs[0]}`,
  },
  {
    question: "Is this medical advice?",
    answer: `No. ${NOT_A_DOCTOR.before}${NOT_A_DOCTOR.strong}${NOT_A_DOCTOR.after}`,
  },
  {
    question: "Who should I talk to about my results?",
    answer: `${COUNCIL_REMINDER.title} ${SCORE_CAN_TELL.paragraphs[1]}`,
  },
  {
    question: "What are the medical-check answers to review with a clinician?",
    answer: `Some questions are safety screens, such as heart history, seizures, certain medications and mental-health history. If you answer one of them below "Often true", the Index still shows your results, and lists those answers beside your score. Take them to a licensed clinician before acting on the score.`,
  },
  {
    question: "Why do I see a waiver?",
    answer:
      "Before you open a medicine card or start the assessment for the first time, you tick \"I understand and agree\". There are no initials to type and nothing is sent to a server. Your browser remembers your choice in local storage on this device, so you are not asked again, until you clear your browser data. The Privacy page has the details.",
    link: { href: "/privacy", label: "Read the Privacy page" },
  },
  {
    question: "Do I have to answer every question?",
    answer:
      "Yes. Each question needs an answer before you can move on, and a personal result is only shown once every question is answered.",
  },
  {
    question: "Are my answers stored?",
    answer: `${answersPrivacy} The Privacy page has the details.`,
  },
  {
    question: "Can I save my results?",
    answer:
      'Yes. "Save My Results" opens your browser\'s print window, where you can print the report or save it as a PDF. Medicines you save with the heart button stay in your browser on that device.',
  },
  {
    question:
      "I found an error in a medicine's information. How do I report it?",
    answer:
      'Open that medicine and use "Suggest Correction". It goes straight to Tony with the exact section.',
  },
  {
    question: "What if I need help right now?",
    answer: `This site can't respond to emergencies. Contact one of these services: ${CRISIS_RESOURCES.map((r) => `${r.name}, ${r.contact}`).join("; ")}. The Contact page lists them too.`,
  },
];
