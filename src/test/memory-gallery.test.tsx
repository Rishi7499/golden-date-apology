import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryGallery } from "@/components/romance/MemoryGallery";

describe("memory gallery", () => {
  it("opens the selected photo and cycles through all six notes in both directions", () => {
    render(<MemoryGallery/>);
    fireEvent.click(screen.getByRole("button", { name: "Open memory 1" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("I’m sorry for the moments I didn’t listen properly—you always deserve my full attention.")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Previous memory" }));
    expect(within(dialog).getByRole("img", { name: "Our cherished memory 6" })).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(dialog).getByRole("img", { name: "Our cherished memory 1" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Next memory" }));
    expect(within(dialog).getByText("I’m sorry for my silly mistakes; losing your smile is the last thing I ever want.")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});