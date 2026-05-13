// Stable Unsplash photo IDs (images.unsplash.com) for La Tavola.
// Each dish gets 3 photos. Restaurant ambiance & chef portraits at bottom.

const U = (id: string, w = 600, h = 400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const dishPhotos: Record<string, string[]> = {
  margherita: [
    U("1513104890138-7c749659a591", 600, 450), // pizza
    U("1565299624946-b28f40a0ae38", 600, 450), // neapolitan
    U("1574071318508-1cdbab80d002", 600, 450), // mozzarella close up
  ],
  carbonara: [
    U("1612874742237-6526221588e3", 600, 450),
    U("1551183053-bf91a1d81141", 600, 450),
    U("1473093295043-cdd812d0e601", 600, 450),
  ],
  lasagna: [
    U("1574894709920-11b28e7367e3", 600, 450),
    U("1619895092538-128f4d5d8cd0", 600, 450),
    U("1556761223-4c4282c73f77", 600, 450),
  ],
  risotto: [
    U("1476124369491-e7addf5db371", 600, 450),
    U("1633964913295-ceb43826a07f", 600, 450),
    U("1565958011703-44f9829ba187", 600, 450),
  ],
  ossobuco: [
    U("1544025162-d76694265947", 600, 450),
    U("1546964124-0cce460f38ef", 600, 450),
    U("1504674900247-0877df9cc836", 600, 450),
  ],
  frittata: [
    U("1551218808-94e220e084d2", 600, 450),
    U("1482049016688-2d3e1b311543", 600, 450),
    U("1525351484163-7529414344d8", 600, 450),
  ],
  tiramisu: [
    U("1571877227200-a0d98ea607e9", 600, 450),
    U("1542826438-bd32f43d626f", 600, 450),
    U("1517433367423-c7e5b0f35086", 600, 450),
  ],
  gnocchi: [
    U("1546069901-ba9599a7e63c", 600, 450),
    U("1473093295043-cdd812d0e601", 600, 450),
    U("1551183053-bf91a1d81141", 600, 450),
  ],
  bistecca: [
    U("1558030006-450675393462", 600, 450),
    U("1546964124-0cce460f38ef", 600, 450),
    U("1504674900247-0877df9cc836", 600, 450),
  ],
  parmigiana: [
    U("1574894709920-11b28e7367e3", 600, 450),
    U("1546069901-ba9599a7e63c", 600, 450),
    U("1551183053-bf91a1d81141", 600, 450),
  ],
};

export const interiorPhotos: string[] = [
  U("1559339352-11d035aa65de", 800, 1000),
  U("1517248135467-4c7edcad34c4", 1000, 700),
  U("1466978913421-dad2ebd01d17", 800, 1100),
  U("1414235077428-338989a2e8c0", 900, 650),
  U("1552566626-52f8b828add9", 800, 950),
  U("1517248135467-4c7edcad34c4", 1000, 700),
  U("1592861956120-e524fc739696", 800, 1050),
  U("1559339352-11d035aa65de", 900, 750),
];

export const interiorOverlays: string[] = [
  "La luce della sera",
  "Un tavolo per due",
  "Il profumo del vino",
  "Storie di famiglia",
  "Tra le candele",
  "L'ora dorata",
  "Calice e racconti",
  "Sussurri di Milano",
];

export const ambianceStrip: string[] = [
  U("1559339352-11d035aa65de", 600, 400),
  U("1414235077428-338989a2e8c0", 600, 400),
  U("1592861956120-e524fc739696", 600, 400),
  U("1517248135467-4c7edcad34c4", 600, 400),
];

export const chefPhotos: Record<string, string> = {
  marco: U("1577219491135-ce391730fb2c", 720, 900),
  giulia: U("1542010589005-d1eacc3918f2", 720, 900),
  lorenzo: U("1556910103-1c02745aae4d", 720, 900),
};

export const storyBookPhoto: string = U("1457369804613-52c61a468e7d", 760, 640);

export const ambienteHeroPhoto: string = U("1517248135467-4c7edcad34c4", 1600, 900);

// Guaranteed-loading fallback if any photo above 404s.
export const fallbackFoodPhoto: string = U("1473093295043-cdd812d0e601", 600, 450);
