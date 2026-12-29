import { useState } from "react";
import { categories, Photo } from "../assets/products";
import { Icon } from "../layout/navbar";

export function Favorite({ active, toggle }) {
  return (
    <button
      className="heart"
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={active}
      onClick={toggle}
    >
      <Icon name="heart" filled={active} />
    </button>
  );
}

export default function Shop({ page, products, query, favorites, toggle }) {
  const [category, setCategory] = useState("Tous");
  const [sort, setSort] = useState("");
  const home = page === "accueil";
  const likes = page === "favoris";
  const results = products.filter(
    (p) =>
      (!likes || favorites.includes(p.id)) &&
      (category === "Tous" || p.category === category) &&
      [p.name, p.category, p.city]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort)
    results.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
  return (
    <>
      {home && (
        <section className="hero">
          <strong>✧ &nbsp; FAIT MAIN AU MAROC</strong>
          <h1>
            L’artisanat marocain,
            <br />
            <em>à portée de main.</em>
          </h1>
          <a className="action" href="#boutique">
            Explorer la boutique <Icon name="arrow" />
          </a>
        </section>
      )}
      <div className="row heading">
        <h2>
          {home ? "Notre sélection" : likes ? "Mes favoris" : "La boutique"}
        </h2>
        <select
          aria-label="Trier par prix"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Trier par</option>
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
      </div>
      <div className="filters">
        {["Tous", ...categories].map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {results.map((p) => (
          <article key={p.id}>
            <a href={"#produit/" + p.id}>
              <Photo product={p} />
              <small>
                {p.category} · {p.city}
              </small>
              <h3>{p.name}</h3>
              <b>{p.price} DH</b>
            </a>
            <Favorite
              active={favorites.includes(p.id)}
              toggle={() => toggle(p.id)}
            />
          </article>
        ))}
      </div>
      {!results.length && (
        <p>
          {likes && !favorites.length
            ? "Votre liste de favoris est vide."
            : "Aucun produit trouvé."}{" "}
          <a className="textLink" href="#accueil">
            Retour à l’accueil
          </a>
        </p>
      )}
    </>
  );
}
