import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { getHealth } from "@/generated/api";
import type { getHealth as getHealthFn } from "@/generated/api";

vi.mock("@/generated/api", () => ({
  getHealth: vi.fn<typeof getHealthFn>(),
}));

describe("App", () => {
  beforeEach(() => {
    vi.mocked(getHealth).mockResolvedValue({
      data: { status: "ok" },
      request: new Request("http://localhost/health"),
      response: new Response(),
    });
  });

  it("renders the starter screen and verifies the API connection", async () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Календарь звонков" })).toBeInTheDocument();
    expect(await screen.findByText("Backend доступен")).toBeVisible();
    expect(screen.getByRole("button", { name: "Перепроверить API" })).toBeEnabled();
  });
});
