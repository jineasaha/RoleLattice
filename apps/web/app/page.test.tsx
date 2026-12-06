// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Home from "./page";

afterEach(cleanup);

describe("landing page", () => {
  it("offers account navigation and labels the discovery preview as fictional", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "Your next role starts with the whole story.",
    );
    expect(
      screen.getAllByRole("link", { name: "Sign in" }).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(/These are fictional examples/)).toBeTruthy();
    expect(screen.getByText(/no live job data is connected yet/i)).toBeTruthy();
  });
});
