import { Photo } from "../assets/products";
export default function Cart({ items, change, total }) {
  return (
    <section className="panel">
      <h2>Mon panier</h2>
      {items.map((p) => (
        <div key={p.id} className="row line">
          <a href={"#produit/" + p.id}>
            <Photo product={p} />
            {p.name}
          </a>
          <div className="buttons">
            <button
              disabled={p.qty === 1}
              onClick={() => change(p.id, p.qty - 1)}
            >
              −
            </button>
            {p.qty}
            <button onClick={() => change(p.id, p.qty + 1)}>+</button>
            <b>{p.price * p.qty} DH</b>
            <button
              aria-label={"Supprimer " + p.name}
              onClick={() => change(p.id, 0)}
            >
              ×
            </button>
          </div>
        </div>
      ))}
      {!items.length ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <h3>Total · {total} DH</h3>
          <a className="action" href="#livraison">
            Passer la commande
          </a>
        </>
      )}
      <p>
        <a href="#boutique">← Continuer mes achats</a>
      </p>
    </section>
  );
}
