// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthForm } from "./auth-form";

const mocks = vi.hoisted(() => ({
  postAuth: vi.fn(),
  push: vi.fn(),
  refresh: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push, refresh: mocks.refresh }),
}));
vi.mock("../lib/auth", () => ({ postAuth: mocks.postAuth }));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("authentication forms", () => {
  it("shows a clear password mismatch before any request", async () => {
    const user = userEvent.setup();
    render(<AuthForm mode="sign-up" />);
    await user.type(
      screen.getByLabelText("Email address"),
      "student@example.com",
    );
    await user.type(screen.getByLabelText("Password"), "first long password");
    await user.type(
      screen.getByLabelText("Confirm password"),
      "another long password",
    );
    await user.click(screen.getByRole("button", { name: "Create account" }));
    expect(screen.getByText("Passwords do not match")).toBeTruthy();
    expect(mocks.postAuth).not.toHaveBeenCalled();
  });

  it("shows the verification step after a successful sign-up", async () => {
    mocks.postAuth.mockResolvedValue({});
    const user = userEvent.setup();
    render(<AuthForm mode="sign-up" />);
    await user.type(
      screen.getByLabelText("Email address"),
      "student@example.com",
    );
    await user.type(screen.getByLabelText("Password"), "a long safe password");
    await user.type(
      screen.getByLabelText("Confirm password"),
      "a long safe password",
    );
    await user.click(screen.getByRole("button", { name: "Create account" }));
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toContain(
        "Check your inbox",
      ),
    );
    expect(mocks.postAuth).toHaveBeenCalledWith("sign-up", {
      email: "student@example.com",
      password: "a long safe password",
    });
  });

  it("routes sign-in to the requested internal page", async () => {
    mocks.postAuth.mockResolvedValue({
      user: { email: "student@example.com" },
    });
    const user = userEvent.setup();
    render(<AuthForm mode="sign-in" next="/onboarding" />);
    await user.type(
      screen.getByLabelText("Email address"),
      "student@example.com",
    );
    await user.type(screen.getByLabelText("Password"), "a long safe password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/onboarding"));
  });
});
