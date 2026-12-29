const icons = {
  heart:
    "M20.5 5.5a5.4 5.4 0 0 0-8.5.9 5.4 5.4 0 0 0-8.5-.9C-1 10 5 15 12 21c7-6 13-11 8.5-15.5Z",
  bag: "M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  arrow: "M3 12h18m-7-7 7 7-7 7",
};
export function Icon({ name, filled }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export default function Navbar({ page, count, query, search, account }) {
  return (
    <header>
      <nav className="wrap">
        <a className="brand" href="#accueil">
          <svg
            width="39"
            height="39"
            viewBox="-21 -21 42 42"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${45 * i})`}
                d="M0 -3 Q-10 -10 0 -20 Q10 -10 0 -3"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.6"
              />
            ))}
          </svg>
          Souk L’ghzal
        </a>
        <div className="links">
          {["Accueil", "Boutique", "Favoris"].map((label) => (
            <a
              key={label}
              className={page === label.toLowerCase() ? "current" : ""}
              href={"#" + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
        </div>
        <label className="search">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Rechercher"
            placeholder="Rechercher…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <a href={account ? "#profil" : "#connexion"} aria-label="Mon compte">
          <Icon name="user" />
        </a>
        <a
          href="#panier"
          className="bag"
          aria-label={"Panier, " + count + " articles"}
        >
          <Icon name="bag" />
          <b>{count}</b>
        </a>
      </nav>
    </header>
  );
}

