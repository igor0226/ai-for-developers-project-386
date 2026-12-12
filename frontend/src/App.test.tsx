import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
});

describe("App", () => {
  it("introduces the service and links to the booking page", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /Меньше переписки.*Больше времени на разговор/s }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Удобное время — без долгих согласований" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Посмотреть страницу записи" })).toHaveAttribute(
      "href",
      "/booking",
    );
    expect(screen.getByRole("link", { name: "Режим владельца" })).toHaveAttribute("href", "/owner");
  });

  it("shows a clear placeholder on the booking page", () => {
    window.history.replaceState({}, "", "/booking");
    render(<App />);

    expect(screen.getByRole("heading", { name: "Страница записи" })).toBeInTheDocument();
    expect(screen.getByText("Сервис готовится к запуску — запись пока недоступна.")).toBeVisible();
    expect(screen.getByRole("link", { name: "Вернуться на главную" })).toHaveAttribute("href", "/");
  });

  it("opens the owner meeting type management page at its own route", () => {
    window.history.replaceState({}, "", "/owner");
    render(<App />);

    expect(screen.getByRole("heading", { name: "Типы встреч" })).toBeInTheDocument();
  });
});
