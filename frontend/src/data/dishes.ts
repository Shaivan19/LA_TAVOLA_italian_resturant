export type DishId =
  | "margherita"
  | "carbonara"
  | "lasagna"
  | "risotto"
  | "ossobuco"
  | "frittata"
  | "tiramisu"
  | "gnocchi"
  | "bistecca"
  | "parmigiana";

export interface Dish {
  id: DishId;
  name: string;
  origin: string;
  price: string;
  story: string;
  steps: string[];
}

export const dishes: Dish[] = [
  {
    id: "margherita",
    name: "Pizza Margherita",
    origin: "Napoli · Campania",
    price: "€14",
    story:
      "Born in 1889 to honor Queen Margherita of Savoy, this pizza wears the colors of the Italian flag — green basil, white mozzarella, red tomato. We treat each pie the way Raffaele Esposito did: with reverence and a screaming-hot wood oven.",
    steps: [
      "Slow-rise dough for 36 hours with a touch of Sicilian sea salt.",
      "Hand-crushed San Marzano tomatoes, raw and unsweetened.",
      "Fior di latte mozzarella torn by hand at the very last moment.",
      "Ninety seconds at 480°C in our wood-fired oven — leopard-spotted crust.",
      "Finished with basil from our terrace and a thread of cold-pressed olive oil.",
    ],
  },
  {
    id: "carbonara",
    name: "Spaghetti alla Carbonara",
    origin: "Roma · Lazio",
    price: "€18",
    story:
      "There is no cream in carbonara. There is only egg, pecorino, guanciale, and pepper — and the alchemy of a Roman kitchen. We use the recipe Nonna Rosa brought back from a trattoria near Trastevere in 1972.",
    steps: [
      "Bronze-die spaghetti from a small mill in Gragnano.",
      "Guanciale cured for 90 days, rendered slowly until amber.",
      "Egg yolks and Pecorino Romano beaten into a velvet cream.",
      "Pasta tossed off the heat — never scrambled, always silken.",
      "Cracked Sarawak pepper, finished tableside.",
    ],
  },
  {
    id: "lasagna",
    name: "Lasagna alla Bolognese",
    origin: "Bologna · Emilia-Romagna",
    price: "€22",
    story:
      "Bologna gave the world its yellow egg pasta and its patient ragù. Our lasagna is built layer by layer over two days — green spinach pasta sheets, eight-hour ragù, and a béchamel as soft as a sigh.",
    steps: [
      "Sfoglia verde rolled to 0.8mm — the old Bolognese standard.",
      "Ragù simmered with beef shin, pork shoulder, soffritto, milk and Sangiovese for eight hours.",
      "Béchamel scented with bay leaf and a whisper of nutmeg.",
      "Seven alternating layers, sealed under a blanket of Parmigiano Reggiano 24-month.",
      "Baked until the corners crisp and the center trembles.",
    ],
  },
  {
    id: "risotto",
    name: "Risotto alla Milanese",
    origin: "Milano · Lombardia",
    price: "€24",
    story:
      "The dish that defines our city. Saffron threads, butter, marrow, and Carnaroli rice — gold from the soil of the Po valley. Nonna Rosa stirred her first plate of this on the day she opened our doors.",
    steps: [
      "Carnaroli rice toasted dry until it hums against the pan.",
      "A glass of dry white wine, absorbed entirely.",
      "Veal-bone brodo, added one ladle at a time, for eighteen minutes.",
      "Iranian saffron threads bloomed in warm broth, stirred in at the end.",
      "Mantecato off the heat with cold butter and Parmigiano — all'onda, in waves.",
    ],
  },
  {
    id: "ossobuco",
    name: "Ossobuco",
    origin: "Milano · Lombardia",
    price: "€32",
    story:
      "A Milanese inheritance. Veal shank braised until the meat slips from the bone and the marrow turns into liquid gold. We serve it with gremolata — lemon zest, parsley, garlic — a bright counterpoint to the deep braise.",
    steps: [
      "Veal shanks tied, dredged, and seared in clarified butter.",
      "Soffritto of onion, carrot, celery built slowly under the meat.",
      "Deglazed with white wine, then tomato and brodo.",
      "Three hours in a low oven, basted every twenty minutes.",
      "Finished with a fresh gremolata, lifted from the page of the family book.",
    ],
  },
  {
    id: "frittata",
    name: "Frittata di Stagione",
    origin: "Tutta Italia",
    price: "€16",
    story:
      "Italy's most honest dish. Whatever the garden gives this week, we fold into eggs and finish under the salamander. Today: zucchini blossoms, sweet onion, fresh pecorino, and a few leaves of mint.",
    steps: [
      "Eggs from the Rossi family farm in Piemonte.",
      "Seasonal vegetables sweated in olive oil, never browned.",
      "Beaten with grated pecorino sardo and a touch of cream.",
      "Started on the stovetop, finished under the broiler until just set.",
      "Cut into wedges, served warm — not hot — as Nonna insists.",
    ],
  },
  {
    id: "tiramisu",
    name: "Tiramisù",
    origin: "Venezia · Veneto",
    price: "€12",
    story:
      "The name means 'pick me up,' and that is the Venetian truth of it: coffee, cocoa, mascarpone, and sweet wine. Our recipe is the one written in Nonna's hand on the last page of the family book.",
    steps: [
      "Savoiardi soaked briefly in espresso laced with Marsala.",
      "Mascarpone from a single dairy in the Veneto, whipped with egg yolks and sugar.",
      "Egg whites folded in to lighten — the secret to the cloud-like texture.",
      "Layered twice in a glass dish, rested overnight to settle.",
      "Dusted with bitter Venezuelan cocoa just before serving.",
    ],
  },
  {
    id: "gnocchi",
    name: "Gnocchi di Patate",
    origin: "Tutta Italia",
    price: "€19",
    story:
      "Pillows of potato and flour, the most forgiving and the most cruel of all pastas. Too much flour and they turn to stone; too little and they fall apart. We make them every morning, by hand, on a marble bench.",
    steps: [
      "Potatoes baked in salt to dry the flesh thoroughly.",
      "Riced while still warm and bound with the smallest possible amount of '00' flour.",
      "Rolled into ropes and cut into small thumbprint pillows.",
      "Boiled until they bob to the surface — sixty seconds, no more.",
      "Tossed in butter, sage, and brown butter; finished with Parmigiano.",
    ],
  },
  {
    id: "bistecca",
    name: "Bistecca alla Fiorentina",
    origin: "Firenze · Toscana",
    price: "€48",
    story:
      "Three fingers thick, from Chianina cattle in the Val di Chiana. We salt it with crystal sea salt, char it over olive wood embers, and serve it sliced — rare in the center, almost crisp at the bone. Lemon, oil, and silence.",
    steps: [
      "Aged 35 days on the bone, brought to room temperature for two hours.",
      "Seared four minutes per side directly on the embers.",
      "Stood upright on the bone for two minutes to cook through the spine.",
      "Rested ten minutes under foil — long enough to read a poem.",
      "Sliced thick, dressed with Tuscan olive oil and flaked salt.",
    ],
  },
  {
    id: "parmigiana",
    name: "Parmigiana di Melanzane",
    origin: "Napoli · Sud Italia",
    price: "€20",
    story:
      "A southern song. Eggplant, tomato, basil, mozzarella di bufala, and parmigiano — layered like a lullaby. Our version is the one Nonna's sister, Gina, taught us in Capri the summer of 1990.",
    steps: [
      "Eggplant salted overnight to draw out bitterness, then fried in olive oil.",
      "Tomato sauce simmered with garlic, basil stems, and a pinch of sugar.",
      "Layered with fior di latte and 24-month Parmigiano Reggiano.",
      "Rested ten minutes between each layer so the structure holds.",
      "Baked until the top blisters; served warm, never piping hot.",
    ],
  },
];
