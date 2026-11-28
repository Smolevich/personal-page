import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { App } from "./App";
import { aPage } from "./test/fixture";

test("shows the person's name and role", () => {
  render(<App data={aPage()} />);
  expect(screen.getByRole("heading", { name: "Ролло Полоскун" })).toBeTruthy();
  expect(screen.getByText("Tech Lead")).toBeTruthy();
});
