import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PsychedelicReadinessIndexPage, { metadata } from "@/app/page";
import { MEDICINES, QUESTIONS } from "@/lib/content/pri-data";
import { SAFETY_DATA } from "@/lib/content/pri-safety-data";

describe("/ (the Psychedelic Readiness Index)", () => {
  it("has no safety hold: every medicine link opens the index with the waiver, not a block", () => {
    // The hold is gone (owner, 2026-12-08), so the page takes no search params at all.
    expect(PsychedelicReadinessIndexPage.length).toBe(0);
    for (const m of ["ibogaine", ...MEDICINES.filter((x) => !SAFETY_DATA[x.id]).map((x) => x.id)]) {
      window.history.pushState({}, "", `/?m=${m}`);
      const { unmount } = render(<PsychedelicReadinessIndexPage />);
      expect(screen.queryByText("Temporary safety hold")).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "This assessment is temporarily unavailable" })).not.toBeInTheDocument();
      expect(screen.getAllByRole("button", { name: /Begin Assessment/ }).length).toBeGreaterThan(0);
      unmount();
    }
    window.history.pushState({}, "", "/");
  });

  it("an ibogaine link shows the waiver first, then the ibogaine card with its cardiac warning", async () => {
    window.history.pushState({}, "", "/?m=ibogaine");
    const user = userEvent.setup();
    render(<PsychedelicReadinessIndexPage />);
    expect(screen.getByRole("heading", { name: "Before You Go In" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: "I understand and agree" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(localStorage.getItem("pri-waiver-v1")).toBe("agreed");
    expect((await screen.findAllByText(/QT|cardiac|heart/i, {}, { timeout: 15000 })).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Ibogaine/).length).toBeGreaterThan(0);
    window.history.pushState({}, "", "/");
  });

  it("an unreviewed medicine link (kanna) shows the waiver first, then opens the kanna card", async () => {
    window.history.pushState({}, "", "/?m=kanna");
    const user = userEvent.setup();
    const kanna = MEDICINES.find((x) => x.id === "kanna")!;
    expect(SAFETY_DATA.kanna).toBeUndefined();
    render(<PsychedelicReadinessIndexPage />);
    expect(screen.getByRole("heading", { name: "Before You Go In" })).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "I understand and agree" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByText(kanna.latin, {}, { timeout: 15000 })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Before You Go In" })).not.toBeInTheDocument();
    window.history.pushState({}, "", "/");
  });

  it("has its own title, description and canonical", () => {
    expect(metadata.title).toBe("Psychedelic Readiness Index");
    expect(metadata.description).toMatch(/^An educational guide to psychedelic risks/);
    expect(metadata.openGraph).toMatchObject({ url: "/", siteName: "Psychedelic Readiness Index", type: "website" });
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("renders one H1 and the disclaimer", async () => {
    render(<PsychedelicReadinessIndexPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Psychedelic Readiness Index");
    expect(screen.getByText(/This educational tool cannot establish medical safety/)).toBeInTheDocument();
  });

  it("lists the medicines and the interaction sections in the HTML", async () => {
    const { container } = render(<PsychedelicReadinessIndexPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Substances and protocols" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "MAO-B Interaction Matrix" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Medication Interaction Guide" })).toBeInTheDocument();
    expect(container.textContent).toContain("Psilocybin Mushrooms");
    expect(container.textContent).toContain("Ayahuasca");
    expect(screen.getAllByText("Poison hazard. Anticholinergic deliriant. Do not ingest.")).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "call 911" })[0]).toHaveAttribute("href", "tel:911");
  });

  it("starts the assessment and moves through questions with Next and Back", async () => {
    const user = userEvent.setup();
    render(<PsychedelicReadinessIndexPage />);
    await user.click(screen.getAllByRole("button", { name: /Begin Assessment/ })[0]);
    // First visit: the one-time waiver comes before the assessment.
    await user.click(screen.getByRole("checkbox", { name: "I understand and agree" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByText(`1 / ${QUESTIONS.length}`)).toBeInTheDocument();
    expect(screen.getByText(QUESTIONS[0].text)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Back/ })).toBeDisabled();

    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "9" } });
    expect(screen.getByText("9/10")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Next/ }));
    expect(screen.getByText(`2 / ${QUESTIONS.length}`)).toBeInTheDocument();
    expect(screen.getByText(QUESTIONS[1].text)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Back/ }));
    expect(screen.getByText(`1 / ${QUESTIONS.length}`)).toBeInTheDocument();
    expect(screen.getByText("9/10")).toBeInTheDocument();
  });

  it("links to the medicines anchor, the philosophy and ImpactSoul", async () => {
    render(<PsychedelicReadinessIndexPage />);
    expect(screen.getByRole("link", { name: /Browse the reference guide/ })).toHaveAttribute("href", "#medicines");
    expect(screen.getByRole("link", { name: /The Diode of Perception/ })).toHaveAttribute("href", "https://tonygreenberg.com/the-philosophy");
    expect(screen.getByRole("link", { name: /^ImpactSoul$/ })).toHaveAttribute("href", "https://impactsoul.is");
  });
});
