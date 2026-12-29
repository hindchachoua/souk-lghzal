import { useEffect, useState } from "react";
import "./i18n";
import "./App.css";
import Authentication from "./authentication";
import Navbar from "./layout/navbar";
import Shop from "./landingPage";
import Detail from "./productDetail";
import Cart from "./panier";
import Checkout from "./checkout/form";
import Profile from "./profile";
import Dashboard from "./dashboardAdmin";
import Manage from "./manageP";
import { initialProducts } from "./assets/products";

function useLocal(key, initial) {
  const storageKey = "souk." + key;
  const [value, setValue] = useState(
    () => JSON.parse(localStorage.getItem(storageKey)) ?? initial,
  );
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(value));
  }, [storageKey, value]);
  return [value, setValue];
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash);
  const [page, id] = route.slice(1).split("/");
  const [query, setQuery] = useState("");
  const [account, setAccount] = useState("");
  const [products, setProducts] = useLocal("products", initialProducts);
  const [favorites, setFavorites] = useLocal("favorites", []);
  const [cart, setCart] = useLocal("cart", {});
  const [orders, setOrders] = useLocal("orders", []);
  useEffect(() => {
    document.title = "Souk L’ghzal";
    document.documentElement.lang = "fr";
    function navigate() {
      setRoute(window.location.hash);
      if (window.location.hash !== "#boutique") setQuery("");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const product = products.find((p) => p.id === id);
  const items = products
    .filter((p) => cart[p.id])
    .map((p) => ({ ...p, qty: cart[p.id] }));
  const total = items.reduce((sum, p) => sum + p.price * p.qty, 0);
  function change(key, qty) {
    setCart({ ...cart, [key]: qty });
  }
  function toggle(key) {
    setFavorites(
      favorites.includes(key)
        ? favorites.filter((f) => f !== key)
        : [...favorites, key],
    );
  }
  function confirmOrder() {
    const order = {
      id: orders.length + 1,
      date: new Date().toLocaleDateString("fr-FR"),
      lines: items.map((p) => p.qty + " × " + p.name),
      total,
      status: "En préparation",
    };
    setOrders([order, ...orders]);
    setCart({});
    window.location.hash = "profil";
  }
  function save(p) {
    setProducts(
      products.some((x) => x.id === p.id)
        ? products.map((x) => (x.id === p.id ? p : x))
        : [p, ...products],
    );
  }
  function remove(key) {
    setProducts(products.filter((p) => p.id !== key));
    setFavorites(favorites.filter((f) => f !== key));
    change(key, 0);
  }
  function content() {
    switch (page) {
      case "connexion":
        return (
          <Authentication
            onSuccess={(name) => {
              setAccount(name);
              window.location.hash = "profil";
            }}
          />
        );
      case "profil":
        return (
          <Profile
            account={account}
            orders={orders}
            logout={() => {
              setAccount("");
              window.location.hash = "accueil";
            }}
          />
        );
      case "produit":
        return product ? (
          <Detail
            product={product}
            active={favorites.includes(id)}
            toggle={() => toggle(id)}
            add={() => {
              change(id, (cart[id] || 0) + 1);
              window.location.hash = "panier";
            }}
          />
        ) : (
          <a href="#boutique">Produit indisponible · Retour à la boutique</a>
        );
      case "livraison":
        if (items.length)
          return <Checkout total={total} confirmOrder={confirmOrder} />;
      // falls through
      case "panier":
        return <Cart items={items} change={change} total={total} />;
      case "admin":
        return (
          <Dashboard
            orders={orders}
            products={products}
            update={(key, status) =>
              setOrders(
                orders.map((o) => (o.id === key ? { ...o, status } : o)),
              )
            }
          />
        );
      case "gestion":
        return <Manage products={products} save={save} remove={remove} />;
      default:
        return (
          <Shop
            key={page}
            page={page || "accueil"}
            products={products}
            favorites={favorites}
            toggle={toggle}
            query={query}
          />
        );
    }
  }
  return (
    <>
      <Navbar
        page={page || "accueil"}
        count={items.reduce((sum, p) => sum + p.qty, 0)}
        account={account}
        query={query}
        search={(q) => {
          setQuery(q);
          window.location.hash = "boutique";
        }}
      />
      <main className="wrap">{content()}</main>
      <footer className="wrap row">
        <span>Souk L’ghzal</span>
        <a href="#profil">Mes commandes</a>
        <a href="#admin">Administration (démo)</a>
      </footer>
    </>
  );
}
