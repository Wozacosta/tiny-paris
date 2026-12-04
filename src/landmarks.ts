export interface Landmark {
  name: string;
  note: string;
  lon: number;
  lat: number;
  zoom: number;
  /** Height in metres to centre on, for tall things. */
  z?: number;
  /** Height of the map label above the ground. */
  top?: number;
}

export const LANDMARKS: Landmark[] = [
  // Centre: the south-west corner of the map.
  { name: "Louvre", note: "1er", lon: 2.3376, lat: 48.8606, zoom: 2.4 },
  { name: "Palais-Royal", note: "1er", lon: 2.3371, lat: 48.8638, zoom: 2.6 },
  { name: "Bourse de Commerce", note: "1er", lon: 2.3428, lat: 48.8628, zoom: 3.2 },
  { name: "Saint-Eustache", note: "1er", lon: 2.3451, lat: 48.8634, zoom: 3.2 },
  { name: "La Samaritaine", note: "1er", lon: 2.3425, lat: 48.859, zoom: 3 },
  { name: "Tour Saint-Jacques", note: "4e", lon: 2.3488, lat: 48.8579, zoom: 3.4 },
  { name: "Centre Pompidou", note: "4e", lon: 2.3522, lat: 48.8606, zoom: 2.8 },
  { name: "Palais Brongniart", note: "2e", lon: 2.3412, lat: 48.869, zoom: 3.2 },
  { name: "Opéra Garnier", note: "9e", lon: 2.3316, lat: 48.872, zoom: 2.8 },
  { name: "Galeries Lafayette", note: "9e", lon: 2.3322, lat: 48.8737, zoom: 3 },
  { name: "Porte Saint-Denis", note: "10e", lon: 2.3527, lat: 48.8698, zoom: 3.6 },
  { name: "Porte Saint-Martin", note: "10e", lon: 2.3557, lat: 48.8692, zoom: 3.6 },
  // Montmartre and the stations.
  { name: "Moulin Rouge", note: "Pigalle", lon: 2.3323, lat: 48.8841, zoom: 3.6 },
  { name: "Sacré-Cœur", note: "18e", lon: 2.3431, lat: 48.8867, zoom: 2.8, z: 30, top: 90 },
  { name: "Place du Tertre", note: "18e", lon: 2.3407, lat: 48.8865, zoom: 3.4 },
  { name: "Moulin de la Galette", note: "18e", lon: 2.3374, lat: 48.8876, zoom: 3.6 },
  { name: "Cimetière de Montmartre", note: "18e", lon: 2.3325, lat: 48.8875, zoom: 2.2 },
  { name: "Le Louxor", note: "cinéma", lon: 2.3497, lat: 48.8833, zoom: 3.6 },
  { name: "Métro 2 viaduct", note: "Barbès", lon: 2.3535, lat: 48.8839, zoom: 3.2, z: 8, top: 14 },
  { name: "Gare du Nord", note: "10e", lon: 2.3553, lat: 48.8809, zoom: 2.2 },
  { name: "Gare de l'Est", note: "10e", lon: 2.359, lat: 48.8768, zoom: 2.2 },
  { name: "Saint-Vincent-de-Paul", note: "10e", lon: 2.3519, lat: 48.8783, zoom: 3 },
  { name: "Halle Pajol", note: "18e", lon: 2.3618, lat: 48.8881, zoom: 3.2 },
  // The canals.
  { name: "Canal Saint-Martin", note: "apéro", lon: 2.3653, lat: 48.8712, zoom: 4.5 },
  { name: "Hôpital Saint-Louis", note: "10e", lon: 2.3685, lat: 48.8738, zoom: 2.8 },
  { name: "Rotonde de la Villette", note: "19e", lon: 2.3693, lat: 48.8838, zoom: 3 },
  { name: "Bassin de la Villette", note: "19e", lon: 2.3735, lat: 48.8865, zoom: 2.2 },
  { name: "Parc de la Villette", note: "19e", lon: 2.3905, lat: 48.8925, zoom: 1.8 },
  { name: "Cité des Sciences", note: "La Géode", lon: 2.388, lat: 48.8955, zoom: 2.6 },
  { name: "Grande Halle", note: "Villette", lon: 2.3905, lat: 48.8907, zoom: 2.8 },
  { name: "Philharmonie", note: "concerts", lon: 2.3942, lat: 48.8918, zoom: 2.8 },
  { name: "Le Zénith", note: "concerts", lon: 2.3935, lat: 48.8941, zoom: 3 },
  // East: Belleville, Ménilmontant, République.
  { name: "Buttes-Chaumont", note: "19e", lon: 2.3826, lat: 48.8809, zoom: 1.8 },
  { name: "Place des Fêtes", note: "19e", lon: 2.3928, lat: 48.8768, zoom: 2.6 },
  { name: "Saint-Jean-Baptiste", note: "Belleville", lon: 2.3836, lat: 48.8745, zoom: 3.2 },
  { name: "Rue Dénoyez", note: "street art", lon: 2.378, lat: 48.8718, zoom: 4.5 },
  { name: "Parc de Belleville", note: "20e", lon: 2.3848, lat: 48.8716, zoom: 2.4 },
  { name: "Notre-Dame-de-la-Croix", note: "Ménilmontant", lon: 2.3864, lat: 48.8691, zoom: 3.2 },
  { name: "Place de la République", note: "manif", lon: 2.3631, lat: 48.8675, zoom: 4 },
  { name: "Cirque d'Hiver", note: "11e", lon: 2.3667, lat: 48.8628, zoom: 3.2 },
  { name: "Père-Lachaise", note: "20e", lon: 2.3935, lat: 48.8614, zoom: 1.8 },
  // The islands and the Left Bank.
  { name: "Notre-Dame", note: "4e", lon: 2.3499, lat: 48.853, zoom: 2.6, z: 40, top: 70 },
  { name: "Sainte-Chapelle", note: "1er", lon: 2.345, lat: 48.8554, zoom: 3.2 },
  { name: "Hôtel de Ville", note: "4e", lon: 2.3522, lat: 48.8564, zoom: 2.8 },
  { name: "Place des Vosges", note: "Marais", lon: 2.3655, lat: 48.8556, zoom: 3 },
  { name: "Bastille", note: "Opéra", lon: 2.3691, lat: 48.8532, zoom: 2.6 },
  { name: "Panthéon", note: "5e", lon: 2.346, lat: 48.8462, zoom: 2.6, z: 40, top: 80 },
  { name: "Jardin du Luxembourg", note: "6e", lon: 2.3371, lat: 48.8462, zoom: 2 },
  { name: "Saint-Germain-des-Prés", note: "6e", lon: 2.3343, lat: 48.8539, zoom: 3.2 },
  { name: "Jardin des Plantes", note: "5e", lon: 2.3588, lat: 48.8439, zoom: 2 },
  { name: "Grande Mosquée", note: "5e", lon: 2.3551, lat: 48.8419, zoom: 3.2 },
  { name: "Tour Montparnasse", note: "15e", lon: 2.3219, lat: 48.8421, zoom: 2.2, z: 100, top: 220 },
  { name: "Musée d'Orsay", note: "7e", lon: 2.3266, lat: 48.86, zoom: 2.6 },
  { name: "Les Invalides", note: "7e", lon: 2.3126, lat: 48.855, zoom: 2.2, z: 40, top: 110 },
  { name: "Tour Eiffel", note: "7e", lon: 2.2945, lat: 48.8583, zoom: 1.8, z: 140, top: 330 },
  { name: "Trocadéro", note: "16e", lon: 2.2876, lat: 48.8625, zoom: 2.2 },
  { name: "Maison de la Radio", note: "16e", lon: 2.2788, lat: 48.8527, zoom: 2.6 },
  { name: "Parc André-Citroën", note: "15e", lon: 2.2747, lat: 48.8409, zoom: 2 },
  // West and north-west.
  { name: "Arc de Triomphe", note: "Étoile", lon: 2.295, lat: 48.8738, zoom: 2.4, z: 25, top: 60 },
  { name: "Grand Palais", note: "8e", lon: 2.3125, lat: 48.8661, zoom: 2.4 },
  { name: "Concorde", note: "8e", lon: 2.3212, lat: 48.8656, zoom: 2.4 },
  { name: "La Madeleine", note: "8e", lon: 2.3245, lat: 48.87, zoom: 3 },
  { name: "Place Vendôme", note: "1er", lon: 2.3294, lat: 48.8675, zoom: 3.2 },
  { name: "Gare Saint-Lazare", note: "8e", lon: 2.325, lat: 48.8763, zoom: 2.2 },
  { name: "Parc Monceau", note: "8e", lon: 2.3088, lat: 48.8797, zoom: 2.4 },
  { name: "Tribunal de Paris", note: "17e", lon: 2.30995, lat: 48.89499, zoom: 2.2, z: 60, top: 170 },
  // South-east and south.
  { name: "Gare de Lyon", note: "12e", lon: 2.3739, lat: 48.8444, zoom: 2.4 },
  { name: "Bercy", note: "12e", lon: 2.3785, lat: 48.8386, zoom: 2.4 },
  { name: "Bibliothèque nationale", note: "13e", lon: 2.376, lat: 48.8337, zoom: 2.2 },
  { name: "Parc Montsouris", note: "14e", lon: 2.3384, lat: 48.8223, zoom: 2 },
  { name: "Cité universitaire", note: "14e", lon: 2.3378, lat: 48.8197, zoom: 2 },
  // Twenty more, added with their own spot repaints.
  { name: "Musée du quai Branly", note: "7e", lon: 2.29763, lat: 48.86088, zoom: 2.8 },
  { name: "Palais de Tokyo", note: "16e", lon: 2.29677, lat: 48.86426, zoom: 2.8 },
  { name: "Palais de l'Élysée", note: "8e", lon: 2.31673, lat: 48.87032, zoom: 2.8 },
  { name: "UNESCO", note: "7e", lon: 2.30619, lat: 48.84972, zoom: 2.6 },
  { name: "Cathédrale Alexandre-Nevsky", note: "8e", lon: 2.30199, lat: 48.87761, zoom: 3.4, z: 20, top: 50 },
  { name: "Cité de la Mode et du Design", note: "13e", lon: 2.36955, lat: 48.84104, zoom: 2.8 },
  { name: "Cinémathèque française", note: "12e", lon: 2.38244, lat: 48.83701, zoom: 3.2 },
  { name: "Fondation Cartier", note: "14e", lon: 2.33177, lat: 48.83727, zoom: 3.2 },
  { name: "Saint-Étienne-du-Mont", note: "5e", lon: 2.34811, lat: 48.84652, zoom: 3.4, z: 15, top: 45 },
  { name: "Saint-Paul-Saint-Louis", note: "4e", lon: 2.36146, lat: 48.85468, zoom: 3.4, z: 20, top: 55 },
  { name: "Musée Rodin", note: "7e", lon: 2.31585, lat: 48.85527, zoom: 3 },
  { name: "Musée Picasso", note: "3e", lon: 2.3623, lat: 48.85983, zoom: 3.4 },
  { name: "Arts et Métiers", note: "3e", lon: 2.35563, lat: 48.86659, zoom: 3.2 },
  { name: "Théâtre des Champs-Élysées", note: "8e", lon: 2.30153, lat: 48.86592, zoom: 3.4 },
  { name: "Saint-Roch", note: "1er", lon: 2.3326, lat: 48.86534, zoom: 3.4 },
  { name: "Viaduc des Arts", note: "12e", lon: 2.37786, lat: 48.84631, zoom: 2.8 },
  { name: "Bibliothèque Sainte-Geneviève", note: "5e", lon: 2.34611, lat: 48.84723, zoom: 3.4 },
  { name: "Saint-Jean de Montmartre", note: "18e", lon: 2.33791, lat: 48.8842, zoom: 3.6 },
  { name: "Musée Carnavalet", note: "3e", lon: 2.36248, lat: 48.85745, zoom: 3.4 },
  { name: "Jacquemart-André", note: "8e", lon: 2.31057, lat: 48.87557, zoom: 3.4 },
  // La Défense and Neuilly, beyond the périphérique.
  { name: "Grande Arche", note: "La Défense", lon: 2.23577, lat: 48.89246, zoom: 2.4, z: 50, top: 135 },
  { name: "CNIT", note: "La Défense", lon: 2.23934, lat: 48.89262, zoom: 2.6 },
  { name: "Tour First", note: "La Défense", lon: 2.25161, lat: 48.88877, zoom: 2.6, z: 100, top: 250 },
  { name: "Tour Hekla", note: "La Défense", lon: 2.23509, lat: 48.88903, zoom: 2.6, z: 100, top: 240 },
  { name: "The Link", note: "La Défense", lon: 2.24789, lat: 48.88726, zoom: 2.6, z: 110, top: 260 },
  { name: "Tour Majunga", note: "La Défense", lon: 2.2436, lat: 48.88888, zoom: 2.8, z: 90, top: 210 },
  { name: "Tour Saint-Gobain", note: "La Défense", lon: 2.24933, lat: 48.88972, zoom: 2.8, z: 80, top: 195 },
  { name: "Tour Total Coupole", note: "La Défense", lon: 2.24347, lat: 48.89275, zoom: 2.8, z: 80, top: 205 },
  { name: "Tour Areva", note: "La Défense", lon: 2.24189, lat: 48.89249, zoom: 2.8, z: 80, top: 200 },
  { name: "Tour Alto", note: "La Défense", lon: 2.25117, lat: 48.88938, zoom: 2.8, z: 70, top: 180 },
  { name: "Tours Société Générale", note: "La Défense", lon: 2.23081, lat: 48.89197, zoom: 2.8, z: 70, top: 185 },
  { name: "Tours Aillaud", note: "Nanterre", lon: 2.22787, lat: 48.88892, zoom: 3, z: 40, top: 120 },
  // Just past the périphérique.
  { name: "Parc des Princes", note: "16e", lon: 2.253, lat: 48.8414, zoom: 2.8 },
  { name: "Roland-Garros", note: "16e", lon: 2.2492, lat: 48.8472, zoom: 2.8 },
  { name: "Tours Mercuriales", note: "Bagnolet", lon: 2.4153, lat: 48.8676, zoom: 3, z: 60, top: 150 },
  { name: "Ballon Generali", note: "15e", lon: 2.274, lat: 48.84142, zoom: 3, z: 40, top: 75 },
  // Thirty-seven more, mostly where the map had few: the south, the 12e, the 17e.
  { name: "Tour Triangle", note: "15e", lon: 2.28595, lat: 48.83164, zoom: 2.4, z: 85, top: 190 },
  { name: "Tours Duo", note: "13e", lon: 2.38273, lat: 48.82497, zoom: 2.4, z: 85, top: 190 },
  { name: "Parc Georges-Brassens", note: "15e", lon: 2.29984, lat: 48.83146, zoom: 2.4 },
  { name: "Gare Montparnasse", note: "15e", lon: 2.3197, lat: 48.8408, zoom: 2.4 },
  { name: "Cimetière du Montparnasse", note: "14e", lon: 2.32706, lat: 48.83799, zoom: 2.2 },
  { name: "Lion de Belfort", note: "Denfert", lon: 2.33247, lat: 48.83433, zoom: 3.6 },
  { name: "Observatoire de Paris", note: "14e", lon: 2.33652, lat: 48.83645, zoom: 3 },
  { name: "Val-de-Grâce", note: "5e", lon: 2.34188, lat: 48.84053, zoom: 3.2, z: 20, top: 50 },
  { name: "Butte-aux-Cailles", note: "13e", lon: 2.3522, lat: 48.8276, zoom: 3.4 },
  { name: "Place d'Italie", note: "13e", lon: 2.3558, lat: 48.8313, zoom: 3 },
  { name: "La Salpêtrière", note: "13e", lon: 2.36414, lat: 48.83894, zoom: 2.8 },
  { name: "Gare d'Austerlitz", note: "13e", lon: 2.3656, lat: 48.8425, zoom: 2.4 },
  { name: "Station F", note: "13e", lon: 2.37184, lat: 48.83332, zoom: 2.8 },
  { name: "Palais de la Porte Dorée", note: "12e", lon: 2.40938, lat: 48.83528, zoom: 3 },
  { name: "Place de la Nation", note: "12e", lon: 2.3959, lat: 48.8484, zoom: 2.8 },
  { name: "Marché d'Aligre", note: "12e", lon: 2.37775, lat: 48.84904, zoom: 3.6 },
  { name: "Rue Crémieux", note: "pastel houses", lon: 2.37087, lat: 48.84688, zoom: 4.5 },
  { name: "Institut du Monde Arabe", note: "5e", lon: 2.35722, lat: 48.84892, zoom: 3.2 },
  { name: "Arènes de Lutèce", note: "5e", lon: 2.3533, lat: 48.8451, zoom: 3.4 },
  { name: "La Sorbonne", note: "5e", lon: 2.3432, lat: 48.8485, zoom: 3.2 },
  { name: "Musée de Cluny", note: "5e", lon: 2.34376, lat: 48.85061, zoom: 3.4 },
  { name: "Saint-Sulpice", note: "6e", lon: 2.33487, lat: 48.85098, zoom: 3, z: 15, top: 45 },
  { name: "Le Bon Marché", note: "7e", lon: 2.3241, lat: 48.8508, zoom: 3 },
  { name: "Institut de France", note: "6e", lon: 2.3371, lat: 48.85684, zoom: 3.2 },
  { name: "Pont Neuf", note: "1er", lon: 2.34081, lat: 48.85652, zoom: 3.2 },
  { name: "Les Halles", note: "La Canopée", lon: 2.34704, lat: 48.86163, zoom: 3 },
  { name: "Archives nationales", note: "3e", lon: 2.3576, lat: 48.86035, zoom: 3.2 },
  { name: "Jardin des Tuileries", note: "1er", lon: 2.32669, lat: 48.86367, zoom: 2.2 },
  { name: "Pont Alexandre III", note: "8e", lon: 2.31354, lat: 48.86364, zoom: 3.2 },
  { name: "Petit Palais", note: "8e", lon: 2.31497, lat: 48.86604, zoom: 3 },
  { name: "Pont de Bir-Hakeim", note: "métro 6", lon: 2.2874, lat: 48.8558, zoom: 3.2 },
  { name: "Piscine Molitor", note: "16e", lon: 2.25339, lat: 48.84512, zoom: 3.2 },
  { name: "Palais des Congrès", note: "17e", lon: 2.28322, lat: 48.87922, zoom: 2.8 },
  { name: "Saint-Augustin", note: "8e", lon: 2.31888, lat: 48.87619, zoom: 3.2, z: 25, top: 60 },
  { name: "La Trinité", note: "9e", lon: 2.33139, lat: 48.8773, zoom: 3.2, z: 15, top: 45 },
  { name: "Parc Martin Luther King", note: "17e", lon: 2.31364, lat: 48.89119, zoom: 2.4 },
  { name: "La Recyclerie", note: "18e", lon: 2.344, lat: 48.89762, zoom: 3.6 },
  // Levallois-Perret and Clichy, north of Neuilly.
  { name: "Île de la Jatte", note: "Levallois", lon: 2.26851, lat: 48.89461, zoom: 2.4 },
  { name: "Parc de la Planchette", note: "Levallois", lon: 2.28607, lat: 48.89518, zoom: 3 },
  { name: "Maison du Peuple", note: "Clichy", lon: 2.31466, lat: 48.90131, zoom: 3.4 },
  { name: "Parc Roger-Salengro", note: "Clichy", lon: 2.31166, lat: 48.90474, zoom: 3 },
];

/** File-name form of a landmark's name, for its picture in public/thumbs. */
export const slug = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The ten best known, for the desktop strip: a walk from west to east. */
export const TOP = [
  "Tour Eiffel",
  "Arc de Triomphe",
  "Les Invalides",
  "Musée d'Orsay",
  "Louvre",
  "Opéra Garnier",
  "Sacré-Cœur",
  "Centre Pompidou",
  "Notre-Dame",
  "Panthéon",
].map((name) => LANDMARKS.find((l) => l.name === name)!);
