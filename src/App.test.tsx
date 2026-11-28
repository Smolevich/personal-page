import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { App } from "./App";

test("shows the person's name and role", () => {
  render(<App data={{ basics: { name: "Ролло Полоскун", label: "Tech Lead" } }} />);
  expect(screen.getByRole("heading", { name: "Ролло Полоскун" })).toBeTruthy();
  expect(screen.getByText("Tech Lead")).toBeTruthy();
});
