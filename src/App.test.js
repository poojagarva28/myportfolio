import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the name and every section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /pooja garva/i })).toBeInTheDocument();
  ["home", "about", "services", "work", "education", "projects", "portfolio", "contact"].forEach((id) =>
    expect(document.getElementById(id)).toBeInTheDocument()
  );
});
