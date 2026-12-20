import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";

interface JsdomError {
  type?: string;
  message?: string;
}

interface JsdomConsole {
  removeAllListeners(event: string): void;
  on(event: "jsdomError", listener: (error: JsdomError) => void): void;
}

const virtualConsole = (window as Window & { _virtualConsole?: JsdomConsole })._virtualConsole;
virtualConsole?.removeAllListeners("jsdomError");
virtualConsole?.on("jsdomError", (error) => {
  if (error.type === "css-parsing") return;
  console.error(error.message ?? "jsdom error");
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.setAttribute("data-theme", "dark");
});
