import { Photo } from "../assets/products";
import { Favorite } from "../landingPage";

export default function Detail({ product, active, toggle, add }) {
  return (
    <section className="detail">
      <Photo product={product} />
      <div>
        <a href="#boutique">← Boutique</a>
        <h2>{product.name}</h2>
        <small>
          {product.category} · {product.city}
        </small>
        <p>{product.description}</p>
        <h3>{product.price} DH</h3>
        <div className="buttons">
          <button className="action" onClick={add}>
            Ajouter au panier
          </button>
          <Favorite active={active} toggle={toggle} />
        </div>
      </div>
    </section>
  );
}
