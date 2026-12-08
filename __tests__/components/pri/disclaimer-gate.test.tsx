import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisclaimerGate } from "@/components/pri/disclaimer-gate";
import { PRI_WAIVER_KEY, PRI_WAIVER_TEXT } from "@/lib/content/pri-waiver";

const proceed = () => screen.getByRole("button", { name: "Continue" });

describe("DisclaimerGate (the one-time waiver)", () => {
  it("shows Tony's waiver text exactly, with one checkbox and Continue disabled", () => {
    render(<DisclaimerGate onConsent={vi.fn()} />);
    expect(screen.getByRole("heading", { name: "Before You Go In" })).toBeInTheDocument();
    expect(screen.getByText(PRI_WAIVER_TEXT)).toBeInTheDocument();
    expect(PRI_WAIVER_TEXT).toBe(
      "This index is for education only. It isn't medical advice, a diagnosis, or clearance to use any substance, and we don't endorse any medicine, provider or use. Iboga and ibogaine carry serious risks, including fatal heart problems, and they are illegal in many places, including the United States. By continuing, I confirm I'm 18 or older, I take full responsibility for my own decisions, and I'll speak with a qualified clinician before acting on anything here.",
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
    expect(screen.getByRole("checkbox", { name: "I understand and agree" })).not.toBeChecked();
    expect(proceed()).toBeDisabled();
    expect(screen.queryByPlaceholderText("e.g. TG")).not.toBeInTheDocument();
  });

  it("enables Continue only while the box is ticked", async () => {
    const user = userEvent.setup();
    const onConsent = vi.fn();
    render(<DisclaimerGate onConsent={onConsent} />);
    await user.click(proceed());
    expect(onConsent).not.toHaveBeenCalled();
    await user.click(screen.getByRole("checkbox"));
    expect(proceed()).toBeEnabled();
    await user.click(screen.getByRole("checkbox"));
    expect(proceed()).toBeDisabled();
  });

  it("calls onConsent once the box is ticked and Continue pressed, with a spinner on the button", async () => {
    const user = userEvent.setup();
    const onConsent = vi.fn();
    render(<DisclaimerGate onConsent={onConsent} />);
    await user.click(screen.getByRole("checkbox"));
    await user.click(proceed());
    expect(onConsent).toHaveBeenCalledTimes(1);
    expect(proceed()).toBeDisabled();
    expect(proceed().querySelector(".animate-spin")).not.toBeNull();
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  it("links to the full disclaimer and terms, and stores nothing itself", () => {
    render(<DisclaimerGate onConsent={vi.fn()} />);
    expect(screen.getByRole("link", { name: "Disclaimer" })).toHaveAttribute("href", "/disclaimer");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(localStorage.getItem(PRI_WAIVER_KEY)).toBeNull();
  });
});
