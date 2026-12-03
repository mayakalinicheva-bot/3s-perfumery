import type { Edition, ScentFilter } from './navigation';

// Temporary catalogue records. Dates and whole-euro prices are fixture data.
const amounts = [95, 140, 240, 180, 75, 210, 85, 120, 90, 200, 160, 230, 80, 275, 145, 100, 185, 215, 155, 225];
const palette = [
  'blue', 'amber', 'mint', 'lavender',
  'pink', 'lime', 'blue', 'amber',
  'mint', 'lavender', 'pink', 'lime',
  'amber', 'blue', 'mint', 'pink',
  'lavender', 'lime', 'amber', 'blue',
] as const;

export type Product = { slug: string; name: string; category: string; edition?: Edition; released: string; price: number; image: string };
export const products: Product[] = amounts.map((price, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    slug: '3s-' + number,
    name: '3S ' + number,
    category: 'Fragrances',
    edition: index < 7 ? 'edition-01' : index < 14 ? 'edition-02' : 'edition-03',
    released: '2026-11-' + number,
    price,
    image: '/images/' + palette[index] + '.webp',
  };
});
export function selectProducts(filter: ScentFilter) {
  return filter === 'all' ? products : products.filter(product => product.edition === filter);
}

// Author-created scent concepts and sample commercial values for the design preview.
const directions = [
  {
    "title": "Cold signal",
    "family": "Fresh / mineral",
    "accent": "#00d9f4",
    "top": [
      "Bergamot",
      "Juniper"
    ],
    "heart": [
      "Iris",
      "Marine accord"
    ],
    "base": [
      "Cedar",
      "Mineral musk"
    ],
    "description": "A cool opening, an almost metallic heart, a quiet trace. Cold signal explores the moment a surface becomes a sensation."
  },
  {
    "title": "After image",
    "family": "Amber / woody",
    "accent": "#f3cd7c",
    "top": [
      "Bitter orange",
      "Pink pepper"
    ],
    "heart": [
      "Black tea",
      "Labdanum"
    ],
    "base": [
      "Amber",
      "Sandalwood"
    ],
    "description": "Light passes through warm glass. Bitter citrus turns to dark tea and wood: the impression of warmth left behind."
  },
  {
    "title": "Open circuit",
    "family": "Green / aromatic",
    "accent": "#c5ddc8",
    "top": [
      "Green mandarin",
      "Basil"
    ],
    "heart": [
      "Violet leaf",
      "Fig leaf"
    ],
    "base": [
      "Vetiver",
      "Cedar"
    ],
    "description": "A green interruption. The sharp edge of a leaf moves towards something softer, woody and persistent."
  },
  {
    "title": "Soft distortion",
    "family": "Floral / musky",
    "accent": "#d4c3ee",
    "top": [
      "Lavender",
      "Bergamot"
    ],
    "heart": [
      "Iris",
      "Heliotrope"
    ],
    "base": [
      "Ambrette",
      "Soft woods"
    ],
    "description": "Familiar, then slightly out of focus. Powdered florals consider the distance between a remembered object and the one in front of us."
  },
  {
    "title": "Sweet impulse",
    "family": "Floral / amber",
    "accent": "#f75fff",
    "top": [
      "Rhubarb",
      "Pink pepper"
    ],
    "heart": [
      "Rose",
      "Peony"
    ],
    "base": [
      "Amber",
      "Musk"
    ],
    "description": "Attraction arrives before explanation. Tart brightness gives way to a soft floral impression and a warm, lingering base."
  },
  {
    "title": "More again",
    "family": "Citrus / green",
    "accent": "#d5ed9c",
    "top": [
      "Lime",
      "Grapefruit"
    ],
    "heart": [
      "Petitgrain",
      "Neroli"
    ],
    "base": [
      "Vetiver",
      "White woods"
    ],
    "description": "A fresh start that asks to happen again. Restless citrus presses against a dry green finish."
  },
  {
    "title": "White noise",
    "family": "Aldehydic / musky",
    "accent": "#00d9f4",
    "top": [
      "Aldehydes",
      "Lemon peel"
    ],
    "heart": [
      "Cotton accord",
      "White iris"
    ],
    "base": [
      "White musk",
      "Cashmeran"
    ],
    "description": "Clean light, many small signals. An airy composition imagines the space between a steady hum and sudden silence."
  },
  {
    "title": "Residual heat",
    "family": "Spicy / amber",
    "accent": "#f3cd7c",
    "top": [
      "Cardamom",
      "Saffron"
    ],
    "heart": [
      "Cinnamon leaf",
      "Suede accord"
    ],
    "base": [
      "Benzoin",
      "Guaiac wood"
    ],
    "description": "The room is empty but the warmth remains. Dry spice and soft suede settle into resin and dark wood."
  },
  {
    "title": "Uncut",
    "family": "Green / woody",
    "accent": "#c5ddc8",
    "top": [
      "Galbanum",
      "Green pepper"
    ],
    "heart": [
      "Tomato leaf",
      "Clary sage"
    ],
    "base": [
      "Oakmoss accord",
      "Patchouli"
    ],
    "description": "An unfinished edge. Crushed stems, aromatic leaves and earthy woods hold their tension without becoming smooth."
  },
  {
    "title": "Blur",
    "family": "Powdery / floral",
    "accent": "#d4c3ee",
    "top": [
      "Violet leaf",
      "Pear"
    ],
    "heart": [
      "Orris",
      "Mimosa"
    ],
    "base": [
      "Sandalwood",
      "Skin musk"
    ],
    "description": "A soft outline instead of a clear picture. Tender fruit and powdered flowers dissolve into a close, warm trace."
  },
  {
    "title": "Sugar static",
    "family": "Gourmand / floral",
    "accent": "#f75fff",
    "top": [
      "Blackcurrant",
      "Ginger"
    ],
    "heart": [
      "Orange blossom",
      "Sugar accord"
    ],
    "base": [
      "Vanilla",
      "Cedar"
    ],
    "description": "A bright flash of sweetness with a dry interruption. Fruit, white blossom and cedar refuse an entirely comfortable finish."
  },
  {
    "title": "Fast forward",
    "family": "Citrus / aromatic",
    "accent": "#d5ed9c",
    "top": [
      "Yuzu",
      "Ginger"
    ],
    "heart": [
      "Green tea",
      "Mint"
    ],
    "base": [
      "Vetiver",
      "Clean musk"
    ],
    "description": "Attention moves ahead of the body. Sharp citrus and mint cut through the softness of green tea."
  },
  {
    "title": "Golden hour",
    "family": "Woody / resinous",
    "accent": "#f3cd7c",
    "top": [
      "Mandarin",
      "Elemi"
    ],
    "heart": [
      "Frankincense",
      "Immortelle"
    ],
    "base": [
      "Amber resin",
      "Cedar"
    ],
    "description": "Low light turns every surface warmer. Citrus, dry flowers and resin mark the slow end of an overstimulated day."
  },
  {
    "title": "Deep intake",
    "family": "Aquatic / woody",
    "accent": "#00d9f4",
    "top": [
      "Sea salt accord",
      "Bergamot"
    ],
    "heart": [
      "Cypress",
      "Seaweed accord"
    ],
    "base": [
      "Driftwood accord",
      "Ambergris accord"
    ],
    "description": "A long breath beside cold water. Salt and dark green branches leave a mineral, weathered impression."
  },
  {
    "title": "Second skin",
    "family": "Green / musky",
    "accent": "#c5ddc8",
    "top": [
      "Bergamot",
      "Angelica"
    ],
    "heart": [
      "Fig milk accord",
      "Iris"
    ],
    "base": [
      "Ambrette",
      "Sandalwood"
    ],
    "description": "The object becomes familiar through contact. Milky green notes and soft woods imagine that almost unnoticed closeness."
  },
  {
    "title": "Overripe",
    "family": "Fruity / chypre",
    "accent": "#f75fff",
    "top": [
      "Plum",
      "Black pepper"
    ],
    "heart": [
      "Osmanthus",
      "Rose"
    ],
    "base": [
      "Patchouli",
      "Oakmoss accord"
    ],
    "description": "Pleasure just beyond its perfect moment. Dark fruit, leathered flowers and an earthy finish explore the edge of excess."
  },
  {
    "title": "Dream residue",
    "family": "Floral / woody",
    "accent": "#d4c3ee",
    "top": [
      "Petitgrain",
      "Lavender"
    ],
    "heart": [
      "Jasmine",
      "Orris"
    ],
    "base": [
      "Cashmeran",
      "Vanilla"
    ],
    "description": "A fragment survives while its context disappears. Quiet flowers and pale woods keep the shape of a half-remembered dream."
  },
  {
    "title": "Acid green",
    "family": "Citrus / bitter",
    "accent": "#d5ed9c",
    "top": [
      "Pomelo",
      "Lime zest"
    ],
    "heart": [
      "Verbena",
      "Mate"
    ],
    "base": [
      "Cedar",
      "Vetiver"
    ],
    "description": "Colour makes a promise before scent arrives. Bitter peel and green tea answer with a clear, dry tension."
  },
  {
    "title": "Last object",
    "family": "Amber / leathery",
    "accent": "#f3cd7c",
    "top": [
      "Bitter orange",
      "Saffron"
    ],
    "heart": [
      "Tobacco leaf accord",
      "Suede accord"
    ],
    "base": [
      "Labdanum",
      "Tonka bean"
    ],
    "description": "One more object before leaving. Warm leather, dry leaves and amber keep the question open after the first attraction fades."
  },
  {
    "title": "Nothing retained",
    "family": "Mineral / incense",
    "accent": "#00d9f4",
    "top": [
      "Juniper",
      "Aldehydes"
    ],
    "heart": [
      "Frankincense",
      "Iris"
    ],
    "base": [
      "Mineral accord",
      "White musk"
    ],
    "description": "An opening that seems to disappear, then returns. Cool incense and pale minerals form a quiet counterpoint to the impulse for more."
  }
];
export function productDirection(product: Product) {
  const index = products.findIndex(item => item.slug === product.slug);
  return directions[Math.max(index, 0)];
}
