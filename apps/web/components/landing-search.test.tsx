// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LandingSearch } from "./landing-search";

afterEach(cleanup);

describe("landing search preview", () => {
  it("clearly explains that live jobs are not connected", async () => {
    const user = userEvent.setup();
    render(<LandingSearch />);
    await user.type(screen.getByLabelText("Role or skill"), "Python backend");
    await user.click(screen.getByRole("button", { name: "Preview search" }));
    expect(screen.getByRole("status").textContent).toContain(
      "live job catalog is coming",
    );
  });
});
