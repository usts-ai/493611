import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("renders DAKGO brand", () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/DAK/i).length).toBeGreaterThan(0);
});
