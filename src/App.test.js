import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  window.history.replaceState(null, "", "/");
});

test("filtre les produits et mémorise les favoris", () => {
  render(<App />);
  fireEvent.click(screen.getByText("Céramique"));
  expect(screen.getAllByRole("article")).toHaveLength(2);
  fireEvent.click(
    within(screen.getAllByRole("article")[0]).getByRole("button"),
  );
  expect(JSON.parse(localStorage.getItem("souk.favorites"))).toEqual(["2"]);
});

test("ajoute un produit et simule une commande", async () => {
  window.history.replaceState(null, "", "#produit/1");
  render(<App />);
  fireEvent.click(screen.getByText("Ajouter au panier"));
  fireEvent.click(await screen.findByText("+"));
  expect(screen.getByText("Total · 500 DH")).toBeInTheDocument();
  fireEvent.click(screen.getByText("Passer la commande"));
  const submit = await screen.findByText("Confirmer la commande");
  screen
    .getAllByRole("textbox")
    .forEach((input) =>
      fireEvent.change(input, {
        target: { value: input.type === "tel" ? "0612345678" : "Test" },
      }),
    );
  fireEvent.click(submit);
  expect(await screen.findByText(/Commande nº 1/)).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("souk.cart"))).toEqual({});
});
