export default function Profile({ account, logout, orders }) {
  return (
    <section className="panel">
      <h2>{account || "Mon espace"}</h2>
      <p>Mode démo · Historique de ce navigateur</p>
      {account ? (
        <button onClick={logout}>Se déconnecter</button>
      ) : (
        <a href="#connexion">Se connecter</a>
      )}
      <h3>Mes commandes</h3>
      {!orders.length && <p>Aucune commande.</p>}
      {orders.map((o) => (
        <div className="line" key={o.id}>
          <b>
            Commande nº {o.id} · {o.date} · {o.status}
          </b>
          <p>{o.lines.join(", ")}</p>
          {o.total} DH
        </div>
      ))}
    </section>
  );
}
