export const categories = ["Vannerie", "Céramique", "Textile", "Maroquinerie"];
export const initialProducts = [
  [
    "Cabas en doum",
    0,
    250,
    "Marrakech",
    "Cabas tressé en feuilles de palmier avec deux anses en cuir.",
  ],
  [
    "Assiette de Fès",
    1,
    140,
    "Fès",
    "Céramique peinte à la main dans les tons bleu et blanc.",
  ],
  [
    "Tapis Beni Ouarain",
    2,
    1250,
    "Azilal",
    "Laine écrue aux losanges noirs avec des franges nouées.",
  ],
  [
    "Babouches safran",
    3,
    190,
    "Fès",
    "Babouches souples en cuir jaune safran à bout pointu.",
  ],
  [
    "Vase en terre cuite",
    1,
    220,
    "Safi",
    "Vase en argile naturelle pour vos bouquets de fleurs séchées.",
  ],
  [
    "Panier à couvercle",
    0,
    160,
    "Essaouira",
    "Panier rond tressé à la main avec un couvercle assorti.",
  ],
  [
    "Sac en cuir",
    3,
    420,
    "Marrakech",
    "Sac à bandoulière en cuir cognac avec une boucle dorée.",
  ],
  [
    "Coussin berbère",
    2,
    180,
    "Taznakht",
    "Coussin brodé aux couleurs de terre, avec des pompons aux quatre coins.",
  ],
].map(([name, category, price, city, description], i) => ({
  id: String(i + 1),
  photo: i,
  name,
  category: categories[category],
  price,
  city,
  description,
}));

export function Photo({ product }) {
  const i = product.photo;
  return (
    <div className="photo" role="img" aria-label={product.name}>
      <div
        style={{
          left: (-((i % 4) * 313.5 + 2) / 309) * 100 + "%",
          top: (-(590 + Math.floor(i / 4) * 314) / 309) * 100 + "%",
        }}
      />
    </div>
  );
}
