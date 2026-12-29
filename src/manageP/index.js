import { useState } from "react";
import { Photo, initialProducts, categories } from "../assets/products";

export default function Manage({ products, save, remove }) {
  const [edit, setEdit] = useState(null);
  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    save({
      ...data,
      id: edit.id || String(Date.now()),
      price: Number(data.price),
      photo: Number(data.photo),
    });
    setEdit(null);
  }
  if (edit)
    return (
      <form className="panel fields" onSubmit={submit}>
        <h2>{edit.id ? "Modifier" : "Ajouter"} un produit</h2>
        <label>
          Nom
          <input
            name="name"
            defaultValue={edit.name}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Prix en DH
          <input
            type="number"
            name="price"
            defaultValue={edit.price}
            min="1"
            required
          />
        </label>
        <label>
          Ville
          <input
            name="city"
            defaultValue={edit.city}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Catégorie
          <select name="category" defaultValue={edit.category}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Photo
          <select name="photo" defaultValue={edit.photo}>
            {initialProducts.map((p) => (
              <option key={p.id} value={p.photo}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Description
          <textarea
            name="description"
            defaultValue={edit.description}
            required
          />
        </label>
        <button className="action">Enregistrer</button>
        <button type="button" onClick={() => setEdit(null)}>
          Annuler
        </button>
      </form>
    );
  return (
    <section className="panel">
      <a href="#admin">← Tableau de bord</a>
      <h2>Mes produits</h2>
      <button className="action" onClick={() => setEdit({})}>
        Ajouter un produit
      </button>
      {products.map((p) => (
        <div key={p.id} className="row line">
          <a href={"#produit/" + p.id}>
            <Photo product={p} />
            {p.name} · {p.price} DH
          </a>
          <div className="buttons">
            <button onClick={() => setEdit(p)}>Modifier</button>
            <button
              onClick={() => {
                if (window.confirm("Supprimer " + p.name + " ?")) remove(p.id);
              }}
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
