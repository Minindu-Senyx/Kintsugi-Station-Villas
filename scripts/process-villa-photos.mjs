/*
 * Builds the website photos from the owners' camera originals in `Villa/`
 * (git-ignored, ~600 MB). Run with `npm run images:villas`.
 *
 *   Villa/Villa 1   -> public/assets/images/villas/acland
 *   Villa/Villa 2   -> public/assets/images/villas/avalon
 *   Villa/Entrance  -> public/assets/images/grounds
 *   Villa/360       -> public/assets/images/tours (equirectangular, for the 360 viewer)
 *
 * The Trincomalee beach houses come from the owners' Airbnb photos in `AIRBNB/`
 * (also git-ignored) and go to public/assets/images/villas/<house>.
 * Either folder may be missing: only the sources that are present are rebuilt.
 *
 * Every photo is resized to 2200px on its longest side and saved as WebP. The
 * originals are 8000px and 10 MB each, far too heavy for a web page.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = path.join(root, "Villa");
const out = path.join(root, "public", "assets", "images");

const HERO = 2600;
const PHOTO = 2200;
const PANORAMA = 5400;

/** [folder in Villa/, original file, output folder, output name, longest side] */
const photos = [
  // Villa Acland (Villa 1)
  ["Villa 1", "CPP08558-HDR.JPG", "villas/acland", "acland-exterior-garden", HERO],
  ["Villa 1", "CPP08566-HDR.JPG", "villas/acland", "acland-exterior-balcony"],
  ["Villa 1", "CPP08468-HDR.JPG", "villas/acland", "acland-breezeway"],
  ["Villa 1", "CPP08746-HDR.JPG", "villas/acland", "acland-stone-passage"],
  ["Villa 1", "CPP08450-HDR.JPG", "villas/acland", "acland-balcony-garden"],
  ["Villa 1", "CPP08305-HDR.JPG", "villas/acland", "acland-balcony-veranda"],
  ["Villa 1", "CPP08311-HDR.JPG", "villas/acland", "acland-balcony-chairs"],
  ["Villa 1", "CPP08343.JPG", "villas/acland", "acland-balcony-canopy"],
  ["Villa 1", "CPP08462-HDR.JPG", "villas/acland", "acland-terrace-lounger"],
  ["Villa 1", "CPP08339-HDR-4.JPG", "villas/acland", "acland-living-lounge"],
  ["Villa 1", "CPP08355-HDR.JPG", "villas/acland", "acland-bedroom-bed"],
  ["Villa 1", "CPP08370-HDR.JPG", "villas/acland", "acland-bedroom-wide"],
  ["Villa 1", "CPP08397-HDR.JPG", "villas/acland", "acland-bedroom-vaulted"],
  ["Villa 1", "CPP08376.JPG", "villas/acland", "acland-bathroom"],
  ["Villa 1", "CPP08403-HDR.JPG", "villas/acland", "acland-kitchen-stairs"],
  ["Villa 1", "CPP08406-HDR.JPG", "villas/acland", "acland-dining-balcony"],
  ["Villa 1", "CPP08416-HDR.JPG", "villas/acland", "acland-dining-table"],

  // Avalon Villa (Villa 2)
  ["Villa 2", "CPP08552-HDR.JPG", "villas/avalon", "avalon-patio", HERO],
  ["Villa 2", "CPP08572-HDR.JPG", "villas/avalon", "avalon-courtyard-seat"],
  ["Villa 2", "CPP08767-HDR.JPG", "villas/avalon", "avalon-courtyard", PHOTO, false, true],
  ["Villa 2", "CPP08776-HDR.JPG", "villas/avalon", "avalon-courtyard-path"],
  ["Villa 2", "CPP08587-HDR.JPG", "villas/avalon", "avalon-veranda-walk"],
  ["Villa 2", "CPP08575-HDR.JPG", "villas/avalon", "avalon-veranda-dining"],
  ["Villa 2", "CPP08579-HDR.JPG", "villas/avalon", "avalon-veranda-table"],
  ["Villa 2", "CPP08584-HDR.JPG", "villas/avalon", "avalon-veranda-lounge"],
  ["Villa 2", "CPP08480-HDR.JPG", "villas/avalon", "avalon-library"],
  ["Villa 2", "CPP08486-HDR.JPG", "villas/avalon", "avalon-library-lounge"],
  ["Villa 2", "CPP08491-HDR.JPG", "villas/avalon", "avalon-cinema"],
  ["Villa 2", "CPP08728-HDR.JPG", "villas/avalon", "avalon-living-room"],
  ["Villa 2", "CPP08626-HDR.JPG", "villas/avalon", "avalon-living-kitchen"],
  ["Villa 2", "CPP08623-HDR.JPG", "villas/avalon", "avalon-piano-hall"],
  ["Villa 2", "CPP08618-HDR.JPG", "villas/avalon", "avalon-piano-hall-portrait"],
  ["Villa 2", "CPP08596-HDR.JPG", "villas/avalon", "avalon-kitchen-bar"],
  ["Villa 2", "CPP08602-HDR.JPG", "villas/avalon", "avalon-kitchen"],
  ["Villa 2", "CPP08638-HDR.JPG", "villas/avalon", "avalon-kitchen-living"],
  ["Villa 2", "CPP08633-HDR.JPG", "villas/avalon", "avalon-kitchen-counter"],
  ["Villa 2", "CPP08608-HDR.JPG", "villas/avalon", "avalon-kitchen-portrait"],
  ["Villa 2", "CPP08641-HDR.JPG", "villas/avalon", "avalon-kitchen-shelves"],
  ["Villa 2", "CPP08793-HDR.JPG", "villas/avalon", "avalon-kitchen-tea"],
  ["Villa 2", "CPP08500-HDR.JPG", "villas/avalon", "avalon-bedroom-king"],
  ["Villa 2", "CPP08508-HDR.JPG", "villas/avalon", "avalon-bedroom-balcony"],
  ["Villa 2", "CPP08696-HDR.JPG", "villas/avalon", "avalon-bedroom-doors"],
  ["Villa 2", "CPP08653-HDR.JPG", "villas/avalon", "avalon-twin-bedroom"],
  ["Villa 2", "CPP08656-HDR.JPG", "villas/avalon", "avalon-twin-bedroom-wardrobe"],
  ["Villa 2", "CPP08799.JPG", "villas/avalon", "avalon-bedside-lamp"],
  ["Villa 2", "CPP08524-HDR.JPG", "villas/avalon", "avalon-jacuzzi-bath"],
  ["Villa 2", "CPP08528-HDR.JPG", "villas/avalon", "avalon-jacuzzi"],
  ["Villa 2", "CPP08714-HDR.JPG", "villas/avalon", "avalon-stone-bath"],
  ["Villa 2", "CPP08720-HDR.JPG", "villas/avalon", "avalon-bathroom-vanity"],

  // The entrance, shared by both villas
  ["Entrance", "CPP08288.JPG", "grounds", "entrance-gate", HERO],
  ["Entrance", "CPP08292.JPG", "grounds", "entrance-path"],

  // 360 panoramas: the width is kept at 2:1 and capped so phones can load them
  ["360", "CAM_20261001093739_0005_D copy.jpg", "tours", "acland-bedroom", PANORAMA, true],
  ["360", "CAM_20261001095716_0009_D copy.jpg", "tours", "acland-kitchen", PANORAMA, true],
  ["360", "CAM_20261001101905_0013_D copy.jpg", "tours", "acland-garden", PANORAMA, true],
  ["360", "CAM_20261001102820_0023_D copy.jpg", "tours", "avalon-living", PANORAMA, true],
  ["360", "CAM_20261001103133_0026_D copy.jpg", "tours", "avalon-cinema", PANORAMA, true],
  ["360", "CAM_20261001103335_0027_D copy.jpg", "tours", "avalon-bedroom", PANORAMA, true],
  ["360", "CAM_20261001104230_0033_D copy.jpg", "tours", "avalon-veranda", PANORAMA, true],
  ["360", "CAM_20261001132849_0050_D copy.jpg", "tours", "avalon-courtyard", PANORAMA, true],
];

/** [folder in AIRBNB/, output house, brightness, [original, output name][]] */
const beach = [
  ["232 - k", "232-k", 1, [
    ["ezgif.com-webp-to-jpg (13).jpg", "courtyard-chairs"],
    ["ezgif.com-webp-to-jpg (15).jpg", "yellow-door"],
    ["ezgif.com-webp-to-jpg (16).jpg", "hall-bicycles"],
    ["IMG_0830small.jpg", "living-room"],
    ["IMG_0860small.jpg", "bathroom"],
    ["IMG_0871.JPG", "courtyard-beach-door"],
    ["IMG_0901small.jpg", "loft"],
    ["IMG_0905.JPG", "boat-doorway"],
    ["IMG_7347.JPG", "sitting-corner"],
  ]],
  ["234 -k", "234-k", 1, [
    ["dutch bay 1.jpg", "boat-on-beach"],
    ["ezgif.com-webp-to-jpg (13).jpg", "side-passage"],
    ["ezgif.com-webp-to-jpg (16).jpg", "kitchen-dining"],
    ["IMG_2813.JPG", "bedroom"],
    ["IMG_2831.JPG", "courtyard-table"],
    ["IMG_2832.JPG", "courtyard-ladder"],
    ["IMG_2834.JPG", "beach-door"],
    ["IMG_2835.JPG", "upper-deck"],
    ["IMG_2841.JPG", "courtyard"],
    ["IMG_2842.JPG", "kitchen"],
    ["IMG_7313.JPG", "living-room"],
  ]],
  ["238 - k", "238-k", 1.18, [
    ["IMG_0769.JPG", "kitchen"],
    ["IMG_0772.JPG", "terrace"],
    ["IMG_0773.JPG", "bathroom"],
    ["IMG_0779.JPG", "dining-table"],
    ["IMG_0780.JPG", "living-room"],
    ["IMG_0796.JPG", "pool"],
    ["IMG_0813.JPG", "sea-windows"],
    ["IMG_0814.JPG", "pool-deck"],
    ["IMG_0828.JPG", "garden"],
    ["IMG_9285.JPG", "hallway"],
  ]],
  ["252", "252", 1, [
    ["IMG_7621a.jpg", "sofa"],
    ["IMG_7641a.jpg", "courtyard"],
    ["IMG_7663a.jpg", "bedroom-doorway"],
    ["IMG_7675a.jpg", "lamp"],
    ["IMG_7697a.jpg", "sea-shutters"],
    ["IMG_7702a.jpg", "outdoor-shower"],
    ["IMG_7706a.jpg", "boats"],
    ["IMG_7713a.jpg", "outdoor-basin"],
    ["IMG_7720a.jpg", "veranda"],
    ["IMG_7742a.jpg", "front-wall"],
  ]],
];

async function runBeach() {
  const from = path.join(root, "AIRBNB");
  if (!fs.existsSync(from)) return console.log("No AIRBNB folder: beach-house photos left as they are.");
  for (const [folder, house, brightness, files] of beach) {
    const outDir = path.join(out, "villas", house);
    fs.mkdirSync(outDir, { recursive: true });
    for (const [file, name] of files) {
      const info = await sharp(path.join(from, folder, file))
        .rotate()
        .resize({ width: PHOTO, height: PHOTO, fit: "inside", withoutEnlargement: true })
        .modulate({ brightness })
        .webp({ quality: 80, effort: 5 })
        .toFile(path.join(outDir, `${house}-${name}.webp`));
      console.log(`villas/${house}/${house}-${name}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
    }
  }
}

/** Lift shadows and warm up underexposed exterior shots without clipping highlights. */
async function liftShadows(pipeline) {
  const { data, info } = await pipeline.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const lutR = new Uint8Array(256);
  const lutG = new Uint8Array(256);
  const lutB = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const x = i / 255;
    const y = Math.pow(x, 0.57);
    const s = y * y * (3 - 2 * y);
    const v = 0.78 * y + 0.22 * s;
    lutR[i] = Math.min(255, Math.max(0, Math.round(v * 255 * 1.03)));
    lutG[i] = Math.min(255, Math.max(0, Math.round(v * 255 * 1.01)));
    lutB[i] = Math.min(255, Math.max(0, Math.round(v * 255 * 0.97)));
  }
  for (let i = 0; i < data.length; i += 3) {
    data[i] = lutR[data[i]];
    data[i + 1] = lutG[data[i + 1]];
    data[i + 2] = lutB[data[i + 2]];
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).modulate({
    saturation: 1.15,
  });
}

async function run() {
  await runBeach();
  if (!fs.existsSync(source)) return console.log("No Villa folder: Kandy photos left as they are.");
  let done = 0;
  for (const [folder, file, dest, name, size = PHOTO, isPanorama = false, needsLift = false] of photos) {
    const input = path.join(source, folder, file);
    const outDir = path.join(out, dest);
    fs.mkdirSync(outDir, { recursive: true });
    let pipeline = sharp(input).rotate();
    if (isPanorama) {
      pipeline.resize({ width: size, withoutEnlargement: true });
    } else {
      pipeline.resize({ width: size, height: size, fit: "inside", withoutEnlargement: true });
    }
    if (needsLift) {
      pipeline = await liftShadows(pipeline);
    }
    const info = await pipeline.webp({ quality: isPanorama ? 70 : 80, effort: 5 }).toFile(path.join(outDir, `${name}.webp`));
    done += 1;
    console.log(`${String(done).padStart(2)}/${photos.length}  ${dest}/${name}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
