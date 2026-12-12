import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../../App";

const meetingTypes = [
  {
    id: "intro",
    title: "Знакомство",
    description: "Короткий разговор",
    duration: 20,
    isActive: true,
  },
  {
    id: "inactive",
    title: "Неактивная встреча",
    duration: 30,
    isActive: false,
  },
];

function availability(slots: { startAt: string }[] = []) {
  const start = new Date("2026-12-14T00:00:00Z");
  const days = Array.from({ length: 14 }, (_, dayIndex) => {
    const date = new Date(start.getTime() + dayIndex * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    return { date, slots: dayIndex === 0 ? slots : [] };
  });
  return {
    startDate: days[0].date,
    endDate: days[13].date,
    days,
  };
}

function jsonResponse(body: unknown, ok = true) {
  return new Response(JSON.stringify(body), {
    status: ok ? 200 : 500,
    headers: { "Content-Type": "application/json" },
  });
}

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "object" && input !== null && "url" in input) {
    return String(input.url);
  }
  return String(input);
}

function openBookingPage() {
  vi.stubGlobal(
    "Request",
    class {
      readonly url: string;

      constructor(input: RequestInfo | URL) {
        this.url = String(input);
      }
    },
  );
  window.history.replaceState({}, "", "/booking");
  return render(<App />);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("guest calendar", () => {
  it("shows loading, active meeting types, and loads availability after type selection", async () => {
    let resolveTypes!: (response: Response) => void;
    let resolveAvailability!: (response: Response) => void;
    const fetchMock = vi.fn<(input: RequestInfo | URL) => Promise<Response>>((input) => {
      if (requestUrl(input).includes("/meeting-types")) {
        return new Promise<Response>((resolve) => {
          resolveTypes = resolve;
        });
      }
      return new Promise<Response>((resolve) => {
        resolveAvailability = resolve;
      });
    });
    vi.stubGlobal("fetch", fetchMock);
    openBookingPage();

    expect(screen.getByText("Загружаем типы встреч…")).toBeVisible();
    await waitFor(() => expect(resolveTypes).toBeTypeOf("function"));
    resolveTypes(jsonResponse(meetingTypes));

    const meetingTypeButton = await screen.findByRole("button", {
      name: /Знакомство.*20 минут/,
    });
    expect(screen.queryByText("Неактивная встреча")).not.toBeInTheDocument();

    fireEvent.click(meetingTypeButton);
    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining("/api/v1/guest/availability?meetingTypeId=intro"),
        }),
      ),
    );
    expect(screen.getByText("Загружаем свободные слоты…")).toBeVisible();
    await waitFor(() => expect(resolveAvailability).toBeTypeOf("function"));
    resolveAvailability(jsonResponse(availability()));
    expect(await screen.findByText("Выберите дату")).toBeVisible();
  });

  it("shows the empty-slot state for a selected date", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) =>
        Promise.resolve(
          jsonResponse(
            requestUrl(input).includes("/meeting-types") ? meetingTypes : availability(),
          ),
        ),
      ),
    );
    openBookingPage();
    fireEvent.click(await screen.findByRole("button", { name: /Знакомство.*20 минут/ }));
    fireEvent.click(await screen.findByRole("button", { name: /понедельник, 14 декабря/i }));

    expect(await screen.findByText("На эту дату свободных слотов нет.")).toBeVisible();
  });

  it("lets a guest select a date and a free start without shifting the owner's calendar date", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) =>
        Promise.resolve(
          jsonResponse(
            requestUrl(input).includes("/meeting-types")
              ? meetingTypes
              : availability([{ startAt: "2026-12-14T09:05:00+05:30" }]),
          ),
        ),
      ),
    );
    openBookingPage();
    fireEvent.click(await screen.findByRole("button", { name: /Знакомство.*20 минут/ }));

    const dateButton = await screen.findByRole("button", {
      name: /понедельник, 14 декабря/i,
    });
    expect(dateButton).toHaveTextContent("14");
    fireEvent.click(dateButton);

    const slot = await screen.findByRole("button", { name: "09:05" });
    fireEvent.click(slot);
    expect(slot).toHaveAttribute("aria-pressed", "true");
    expect(
      within(screen.getByRole("region", { name: "Доступные даты" })).getByRole("button", {
        name: /понедельник, 14 декабря/i,
      }),
    ).toHaveTextContent("понедельник, 14 декабря");
  });

  it("shows a clear error when the guest meeting types cannot be loaded", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(jsonResponse({ message: "network unavailable" }, false))),
    );
    openBookingPage();

    expect(await screen.findByRole("alert")).toHaveTextContent("Не удалось загрузить типы встреч.");
  });

  it("shows a clear error when availability cannot be loaded", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) =>
        Promise.resolve(
          requestUrl(input).includes("/meeting-types")
            ? jsonResponse(meetingTypes)
            : jsonResponse({ message: "temporarily unavailable" }, false),
        ),
      ),
    );
    openBookingPage();
    fireEvent.click(await screen.findByRole("button", { name: /Знакомство.*20 минут/ }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Не удалось загрузить свободные слоты.",
    );
  });
});
