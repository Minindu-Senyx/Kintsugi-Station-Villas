/*
 * The four beach houses in Trincomalee. Only what the photographs show is
 * stated here: bedrooms, capacity, rates, check-in times and Airbnb listings
 * are still to come from the owners. Photos are made by `npm run images:villas`.
 */
import type { RoomSpace, VillaPhoto } from "@/lib/villas";
import { contact, distances } from "@/lib/site";

export type BeachHouse = {
  slug: "232-k" | "234-k" | "238-k" | "252";
  name: string;
  tagline: string;
  /** One sentence for cards and lists. */
  short: string;
  description: string;
  feature: string;
  featureNote: string;
  heroImage: string;
  cardImage: string;
  aboutImage: VillaPhoto;
  spaces: RoomSpace[];
  gallery: VillaPhoto[];
};

type Category = Exclude<VillaPhoto["category"], "all">;

/** [file name, category, caption, alt text] */
type Shot = [string, Category, string, string];

function photos(slug: BeachHouse["slug"], shots: Shot[]): VillaPhoto[] {
  return shots.map(([file, category, caption, alt]) => ({
    src: `/assets/images/villas/${slug}/${slug}-${file}.webp`,
    category,
    caption,
    alt: `${alt} at ${slug.toUpperCase()}`,
  }));
}

type House = Omit<BeachHouse, "spaces" | "gallery" | "heroImage" | "cardImage" | "aboutImage" | "name"> & {
  shots: Shot[];
  hero: string;
  card: string;
  about: string;
  /** [id, name, line, description, file names] */
  rooms: [string, string, string, string, string[]][];
};

function house({ shots, hero, card, about, rooms, ...rest }: House): BeachHouse {
  const gallery = photos(rest.slug, shots);
  const find = (file: string) => gallery.find((p) => p.src.endsWith(`${rest.slug}-${file}.webp`))!;
  return {
    ...rest,
    name: rest.slug.toUpperCase(),
    gallery,
    heroImage: find(hero).src,
    cardImage: find(card).src,
    aboutImage: find(about),
    spaces: rooms.map(([id, name, badge, description, files]) => ({
      id,
      name,
      badge,
      description,
      features: [],
      photos: files.map(find),
    })),
  };
}

export const beachHouses: BeachHouse[] = [
  house({
    slug: "232-k",
    tagline: "A courtyard that opens onto the beach",
    short: "A walled courtyard with a door straight onto the sand, and a high-ceilinged living room.",
    description:
      "232-K is a whitewashed house on the Trincomalee coast. A paved courtyard with an outdoor shower leads through a door onto the beach, and inside there is a long, high-ceilinged living room and a sleeping loft.",
    feature: "Beach door",
    featureNote: "From the courtyard to the sand",
    hero: "courtyard-beach-door",
    card: "courtyard-chairs",
    about: "boat-doorway",
    shots: [
      ["courtyard-beach-door", "outdoor", "The courtyard and beach door", "Paved courtyard with a door open onto the sea"],
      ["courtyard-chairs", "outdoor", "Courtyard chairs", "Wooden chairs around a palm trunk in the courtyard"],
      ["boat-doorway", "outdoor", "The beach from the doorway", "A fishing boat on the sand seen through a blue door"],
      ["yellow-door", "outdoor", "The yellow door", "Yellow front door under a leafy tree"],
      ["living-room", "living", "The living room", "Long living room with a ceiling fan and a wooden bench"],
      ["hall-bicycles", "living", "The hall", "Hall with two bicycles on the wall and a small desk"],
      ["sitting-corner", "living", "Sitting corner", "Small sitting room with a television and an open blue door"],
      ["loft", "bedroom", "The loft", "Sleeping loft with a timber railing"],
      ["bathroom", "bedroom", "The bathroom", "Tiled bathroom with a walk-in shower and basin"],
    ],
    rooms: [
      ["courtyard", "Courtyard & Beach", "Outdoors", "A paved courtyard with an outdoor shower, chairs under a palm and a door onto the sand.", ["courtyard-beach-door", "courtyard-chairs", "boat-doorway", "yellow-door"]],
      ["living", "Living Rooms", "Indoors", "A long living room under a high white ceiling, and a smaller sitting corner.", ["living-room", "hall-bicycles", "sitting-corner"]],
      ["rest", "Loft & Bathroom", "Upstairs and down", "A sleeping loft above, and a tiled bathroom with a walk-in shower.", ["loft", "bathroom"]],
    ],
  }),
  house({
    slug: "234-k",
    tagline: "An upper deck looking over the sea",
    short: "A long courtyard table, a tiled kitchen and an upper deck that looks over the sea.",
    description:
      "234-K is a whitewashed courtyard house on the Trincomalee coast. There is a long timber table in the courtyard, a ladder up to a deck facing the sea, a tiled kitchen and a door that opens onto the beach.",
    feature: "Sea-view deck",
    featureNote: "Above the courtyard",
    hero: "beach-door",
    card: "courtyard-table",
    about: "upper-deck",
    shots: [
      ["beach-door", "outdoor", "Onto the beach", "Door and shuttered window open onto the sand and sea"],
      ["upper-deck", "outdoor", "The upper deck", "Shaded deck with a table, looking over the sea"],
      ["courtyard", "outdoor", "The courtyard", "Courtyard with timber benches, a palm and a ladder to the roof"],
      ["courtyard-table", "outdoor", "The long table", "Long timber table and benches in a white courtyard"],
      ["courtyard-ladder", "outdoor", "Ladder to the deck", "Black ladder leading from the courtyard to the deck"],
      ["side-passage", "outdoor", "The side passage", "Tiled passage under timber beams"],
      ["boat-on-beach", "outdoor", "On the beach", "Teal fishing boat on the sand beside the turquoise sea near 234-K,"],
      ["living-room", "living", "The living room", "Living room with an armchair and a bicycle"],
      ["kitchen-dining", "living", "Kitchen and dining", "Kitchen with a round table and terracotta floor"],
      ["kitchen", "living", "The kitchen", "Open kitchen with shelves and a gas hob"],
      ["bedroom", "bedroom", "The bedroom", "Bed below a mezzanine with a ladder"],
    ],
    rooms: [
      ["deck", "Deck & Beach", "Facing the sea", "A shaded upper deck over the water, and a door that opens onto the sand.", ["upper-deck", "beach-door", "boat-on-beach"]],
      ["courtyard", "Courtyard", "Outdoors", "A white courtyard with a long timber table, benches and a palm.", ["courtyard", "courtyard-table", "courtyard-ladder", "side-passage"]],
      ["living", "Kitchen & Living", "Indoors", "A tiled kitchen with a round dining table, and a living room beside it.", ["kitchen-dining", "kitchen", "living-room"]],
      ["bedroom", "Bedroom", "Under the loft", "A high-ceilinged bedroom with a ladder to a loft.", ["bedroom"]],
    ],
  }),
  house({
    slug: "238-k",
    tagline: "A plunge pool under the palms",
    short: "A plunge pool and timber deck under the palms, with the sea past the garden wall.",
    description:
      "238-K is a courtyard house on the Trincomalee coast with a plunge pool, a timber deck and windows in the garden wall that frame the sea. Indoors there are terracotta floors, a kitchen with a dining table and a bathroom with twin basins.",
    feature: "Plunge pool",
    featureNote: "Timber deck, sea past the wall",
    hero: "pool",
    card: "pool-deck",
    about: "living-room",
    shots: [
      ["pool", "outdoor", "The plunge pool", "Plunge pool and timber deck under palms, with the sea beyond"],
      ["pool-deck", "outdoor", "The pool deck", "Timber deck beside the plunge pool"],
      ["garden", "outdoor", "The garden", "Sandy garden with palms and chairs by the wall"],
      ["sea-windows", "outdoor", "Sea windows", "Table facing two windows in the wall that frame the sea"],
      ["terrace", "outdoor", "The terrace", "Covered terrace with chairs under a glass roof"],
      ["living-room", "living", "The living room", "Living room with terracotta floors and tall windows"],
      ["dining-table", "living", "The dining table", "Timber table with books, looking into the living room"],
      ["kitchen", "living", "The kitchen", "Kitchen with a round dining table under a beamed ceiling"],
      ["bathroom", "bedroom", "The bathroom", "Bathroom with twin basins and a glass shower"],
      ["hallway", "bedroom", "The hallway", "Hallway with a film poster and a sliding door"],
    ],
    rooms: [
      ["pool", "Pool & Garden", "Outdoors", "A plunge pool and timber deck under the palms, with the sea past the wall.", ["pool", "pool-deck", "garden", "sea-windows", "terrace"]],
      ["living", "Living & Dining", "Indoors", "Terracotta floors and tall windows, with a long timber table.", ["living-room", "dining-table"]],
      ["kitchen", "Kitchen", "Indoors", "A white kitchen with a round dining table under a beamed ceiling.", ["kitchen"]],
      ["bathroom", "Bathroom", "Indoors", "Twin basins and a glass shower, through a sliding door.", ["bathroom", "hallway"]],
    ],
  }),
  house({
    slug: "252",
    tagline: "Boats and blue water through the shutters",
    short: "A terracotta courtyard with an outdoor shower and shuttered windows onto the fishing boats.",
    description:
      "252 is a house right on the Trincomalee shore. Its shutters open onto the fishing boats, and there is a terracotta courtyard with a grill, an outdoor shower and a covered seating area.",
    feature: "Sea windows",
    featureNote: "Shutters onto the boats",
    hero: "boats",
    card: "sea-shutters",
    about: "veranda",
    shots: [
      ["boats", "outdoor", "Boats from the window", "Fishing boats on the beach seen through a window"],
      ["sea-shutters", "outdoor", "Shutters to the sea", "Open timber shutters framing the sea"],
      ["veranda", "outdoor", "Covered seating", "Low table and cushions on a covered veranda facing the sea"],
      ["courtyard", "outdoor", "The courtyard", "Terracotta courtyard with a barrel grill"],
      ["outdoor-shower", "outdoor", "Outdoor shower", "Open-air shower beside a shuttered sea window"],
      ["outdoor-basin", "outdoor", "Outdoor basin", "Blue basin and timber ladder against a white wall"],
      ["front-wall", "outdoor", "From the beach", "Whitewashed front wall and doorway"],
      ["sofa", "living", "The sofa", "Grey sofa beside an arched passage"],
      ["bedroom-doorway", "bedroom", "The bedroom", "Doorway into a bedroom with a ceiling fan"],
      ["lamp", "bedroom", "Evening light", "Orange lamp beside a timber blind"],
    ],
    rooms: [
      ["sea", "Sea Windows", "Facing the water", "Shutters that open onto the boats and the bay.", ["boats", "sea-shutters", "front-wall"]],
      ["courtyard", "Courtyard", "Outdoors", "A terracotta courtyard with a grill, an outdoor shower and covered seating.", ["courtyard", "veranda", "outdoor-shower", "outdoor-basin"]],
      ["indoors", "Indoors", "Sitting and sleeping", "A sofa by an arched passage, and the bedroom beyond.", ["sofa", "bedroom-doorway", "lamp"]],
    ],
  }),
];

export const getBeachHouse = (slug: string) => beachHouses.find((h) => h.slug === slug);

const fromKandy = distances.further.find((d) => d.place === "Trincomalee")!;
export const driveFromKandy = `${fromKandy.distance} · about ${fromKandy.time}`;

/** There are no Airbnb listings for the houses yet, so guests ask on WhatsApp. */
export const enquireHref = (name?: string) =>
  `${contact.people[0].whatsappHref}?text=${encodeURIComponent(
    name ? `Hello, I'd like to ask about ${name} in Trincomalee.` : "Hello, I'd like to ask about the Trincomalee beach houses.",
  )}`;
