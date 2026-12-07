import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Route } from "@/routes/index";

const Index = Route.options.component as unknown as ComponentType;

type DialogStub = { showModal(this: HTMLDialogElement): void; close(this: HTMLDialogElement): void };

beforeEach(() => {
  // This jsdom build has no <dialog> methods; real browsers do.
  const dialogMethods: DialogStub = {
    showModal() { this.setAttribute("open", ""); },
    close() { this.removeAttribute("open"); },
  };
  Object.assign(HTMLDialogElement.prototype as unknown as DialogStub, dialogMethods);
  global.fetch = vi.fn().mockResolvedValue(undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

function calls() {
  return (global.fetch as ReturnType<typeof vi.fn>).mock.calls;
}

describe("silent forgiveness notification", () => {
  it("posts the anger level and dodge count to ntfy.sh and opens the date pass immediately", () => {
    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: "I Forgive You" }));

    expect(screen.getByText("The VIP Date Pass")).toBeInTheDocument();
    expect(calls()).toHaveLength(1);

    const [url, init] = calls()[0] as [string, { method: string; headers: Record<string, string>; body: string }];
    expect(url).toBe("https://ntfy.sh/rishi_cutie_alert_749972");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ Title: "She Forgave You!", Priority: "high", Tags: "heart,tada" });
    expect(init.body).toBe("Cutie clicked I Forgive You! Anger Level: 45% | Still Mad Dodges: 0 times");
  });

  it("reports the anger and dodges the cutie actually left behind", () => {
    render(<Index />);

    fireEvent.change(screen.getByLabelText("How mad are you?"), { target: { value: "82" } });
    fireEvent.click(screen.getByRole("button", { name: "Still Mad 😤" }));
    fireEvent.click(screen.getByRole("button", { name: "I Forgive You" }));

    const [, init] = calls()[0] as [string, { body: string }];
    expect(init.body).toBe("Cutie clicked I Forgive You! Anger Level: 82% | Still Mad Dodges: 1 times");
  });

  it("never notifies twice, even after replaying the experience", () => {
    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: "I Forgive You" }));
    fireEvent.click(screen.getByRole("button", { name: "Close celebration and replay" }));
    fireEvent.click(screen.getByRole("button", { name: "I Forgive You" }));

    expect(calls()).toHaveLength(1);
  });

  it("still celebrates when the notification request fails", () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("offline"));

    render(<Index />);
    fireEvent.click(screen.getByRole("button", { name: "I Forgive You" }));

    expect(screen.getByText("The VIP Date Pass")).toBeInTheDocument();
  });
});
