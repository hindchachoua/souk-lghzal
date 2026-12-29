export default function Checkout({ total, confirmOrder }) {
  return (
    <form
      className="panel fields"
      onSubmit={(e) => {
        e.preventDefault();
        confirmOrder();
      }}
    >
      <a href="#panier">← Panier</a>
      <h2>Livraison</h2>
      <p>Simulation locale. Utilisez des informations fictives.</p>
      <label>
        Nom complet
        <input required pattern=".*\S.*" />
      </label>
      <label>
        Téléphone
        <input
          required
          type="tel"
          pattern="0[5-7][0-9]{8}"
          placeholder="0612345678"
        />
      </label>
      <label>
        Ville
        <input required pattern=".*\S.*" />
      </label>
      <label>
        Adresse
        <input required pattern=".*\S.*" />
      </label>
      <p>Paiement à la livraison · {total} DH</p>
      <button className="action">Confirmer la commande</button>
    </form>
  );
}
