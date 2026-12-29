export default function Dashboard({ orders, products, update }) {
  const amount = orders.reduce((sum, o) => sum + o.total, 0);
  return (
    <section className="panel">
      <h2>Tableau de bord</h2>
      <p>
        {products.length} produits · {orders.length} commandes · {amount} DH
      </p>
      <a href="#gestion" className="action">
        Gérer les produits
      </a>
      <h3>Commandes simulées</h3>
      {orders.map((o) => (
        <div className="row line" key={o.id}>
          <div>
            nº {o.id} · {o.total} DH<p>{o.lines.join(", ")}</p>
          </div>
          <select
            aria-label={"Statut " + o.id}
            value={o.status}
            onChange={(e) => update(o.id, e.target.value)}
          >
            <option>En préparation</option>
            <option>Expédiée</option>
            <option>Livrée</option>
          </select>
        </div>
      ))}
    </section>
  );
}
