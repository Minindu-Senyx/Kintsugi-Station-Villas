"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { beachHouses } from "@/lib/beachHouses";
import { delay } from "@/lib/motion";
import { allVillas, type VillaPhoto } from "@/lib/villas";

const places = [
  { id: "all", label: "Both places" },
  { id: "kandy", label: "Kandy" },
  { id: "trincomalee", label: "Trincomalee" },
] as const;
type PlaceId = (typeof places)[number]["id"];

const rooms = [
  { id: "all", label: "All photos" },
  { id: "bedroom", label: "Bedrooms & baths" },
  { id: "living", label: "Living & dining" },
  { id: "outdoor", label: "Outdoors" },
] as const;
type RoomId = (typeof rooms)[number]["id"];

/** How many photos a house shows before "Show all". */
const PREVIEW = 6;

type Photo = VillaPhoto & { house: string };

type House = {
  id: string;
  name: string;
  /** The house's own page; the shared grounds have none. */
  href?: string;
  photos: Photo[];
};

/** Deals outdoor, living and bedroom shots in turn, so a house's preview shows all of it. */
function mixed(name: string, gallery: VillaPhoto[]): Photo[] {
  const groups = (["outdoor", "living", "bedroom"] as const).map((c) => gallery.filter((p) => p.category === c));
  return gallery
    .flatMap((_, i) => groups.flatMap((group) => group[i] ?? []))
    .map((p) => ({ ...p, house: name }));
}

const grounds: VillaPhoto[] = [
  { src: "/assets/images/grounds/entrance-gate.webp", alt: "The open gate and stone path at the entrance to Kintsugi Station", caption: "Entrance gate", category: "outdoor" },
  { src: "/assets/images/grounds/entrance-path.webp", alt: "Stone path with a line of white pebbles, leading from the gate under trees to Kintsugi Station", caption: "Entrance path", category: "outdoor" },
  { src: "/assets/images/grounds/estate-courtyard.webp", alt: "Paved courtyard terrace shaded by lush canopy trees and decorative urns at Kintsugi Station", caption: "Estate courtyard", category: "outdoor" },
];

const destinations: { id: Exclude<PlaceId, "all">; name: string; line: string; houses: House[] }[] = [
  {
    id: "kandy",
    name: "Kandy",
    line: "Two hillside villas among the trees.",
    houses: [
      ...allVillas.map((v) => ({ id: v.slug, name: v.name, href: `/villas/${v.slug}`, photos: mixed(v.name, v.gallery) })),
      { id: "grounds", name: "The grounds", photos: mixed("Kintsugi Station", grounds) },
    ],
  },
  {
    id: "trincomalee",
    name: "Trincomalee",
    line: "Four beach houses on the east coast.",
    houses: beachHouses.map((h) => ({ id: h.slug, name: h.name, href: `/villas/${h.slug}`, photos: mixed(h.name, h.gallery) })),
  },
];

type TileProps = {
  photo: Photo;
  /** Stagger for the tile's scroll reveal, in ms. */
  wait: number;
  onOpen: (p: Photo) => void;
};

function Tile({ photo, wait, onOpen }: TileProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      data-reveal="image"
      style={delay(wait)}
      className="group relative block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-offset-[-3px]"
      aria-label={`View photo: ${photo.caption}, ${photo.house}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover group-hover:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(10,14,11,0.62),rgba(10,14,11,0))]"
      />
      <span className="absolute bottom-[1.3rem] left-[1.25rem] font-serif text-[0.7rem] leading-[1rem] tracking-[0.2em] text-ivory uppercase transition-transform duration-700 ease-soft group-hover:-translate-y-[0.3rem]">
        {photo.caption}
        <span
          aria-hidden="true"
          className="mt-[0.45rem] block h-px w-[1.8rem] origin-left scale-x-0 bg-gold-light transition-transform duration-700 ease-soft group-hover:scale-x-100"
        />
      </span>
    </button>
  );
}

function Chips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-[0.62rem]">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={`h-[2rem] rounded-full border px-[1.15rem] font-serif text-[0.855rem] transition-colors duration-500 ${
            option.id === value
              ? "border-marble bg-marble text-ivory"
              : "border-line-strong text-ink-soft hover:border-marble hover:bg-marble/5"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function GalleryGrid() {
  const [place, setPlace] = useState<PlaceId>("all");
  const [room, setRoom] = useState<RoomId>("all");
  const [expanded, setExpanded] = useState<string[]>([]);
  // The lightbox photo is kept after closing so the dialog can fade out with it.
  const [active, setActive] = useState<Photo | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const shown = destinations
    .filter((d) => place === "all" || d.id === place)
    .map((d) => ({
      ...d,
      houses: d.houses
        .map((h) => ({ ...h, photos: h.photos.filter((p) => room === "all" || p.category === room) }))
        .filter((h) => h.photos.length > 0),
    }));

  // The lightbox steps through one house, including photos not yet shown in the grid.
  const sequence =
    shown.flatMap((d) => d.houses).find((h) => h.photos.some((p) => p.src === active?.src))?.photos ?? [];
  const index = sequence.findIndex((p) => p.src === active?.src);

  const openPhoto = (photo: Photo) => {
    setActive(photo);
    setIsOpen(true);
  };
  const step = (dir: 1 | -1) => {
    if (index < 0) return;
    setActive(sequence[(index + dir + sequence.length) % sequence.length]);
  };

  const arrowButton =
    "group absolute top-[calc(50%-1.25rem)] grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/60";

  return (
    <>
      <div style={delay(550)} className="enter-rise mt-[1.5rem] flex flex-col gap-[0.9rem] px-5">
        <Chips label="Filter by location" options={places} value={place} onChange={setPlace} />
        <Chips label="Filter by room" options={rooms} value={room} onChange={setRoom} />
      </div>

      {/* Keyed by filter so each view's tiles unveil afresh. */}
      <div key={`${place}-${room}`} className="mt-[1.8rem]">
        {shown.map((destination) => (
          <section
            key={destination.id}
            aria-labelledby={`gallery-${destination.id}`}
            data-place={destination.id === "trincomalee" ? "coast" : undefined}
            className="border-t border-line bg-ivory py-12 text-ink"
          >
            <div className="mx-auto max-w-[64rem] px-3 lg:px-[1.0625rem]">
              <h2 id={`gallery-${destination.id}`} className="text-center font-serif text-[2.2rem] leading-[1.1]">
                {destination.name}
              </h2>
              <p className="mt-2 text-center font-serif text-[1.05rem] text-ink-soft">{destination.line}</p>

              {destination.houses.map((house) => {
                const open = expanded.includes(house.id);
                return (
                  <div key={house.id} className="mt-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
                      <h3 className="font-serif text-[1.45rem] leading-none">{house.name}</h3>
                      {house.href && (
                        <Link
                          href={house.href}
                          className="inline-flex min-h-6 items-center text-[0.88rem] font-medium text-gold underline underline-offset-4 hover:text-gold-hover"
                        >
                          View {house.name}
                        </Link>
                      )}
                    </div>
                    <div id={`photos-${house.id}`} className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {house.photos.slice(0, open ? undefined : PREVIEW).map((photo, i) => (
                        <Tile key={photo.src} photo={photo} wait={(i % 3) * 120} onOpen={openPhoto} />
                      ))}
                    </div>
                    {house.photos.length > PREVIEW && (
                      <div className="mt-4 flex justify-center">
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`photos-${house.id}`}
                          onClick={() =>
                            setExpanded((ids) => (open ? ids.filter((id) => id !== house.id) : [...ids, house.id]))
                          }
                          className="btn-secondary btn-compact"
                        >
                          {open ? "Show fewer" : `Show all ${house.photos.length} photos`}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={active ? `${active.caption}, ${active.house}` : "Photo"}
        onClose={() => setIsOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="lightbox m-auto max-h-[92vh] w-[min(92vw,70rem)] bg-transparent p-0"
      >
        {active && (
          <figure className="relative">
            {/* Keyed by photo so each one fades in as the visitor steps through. */}
            <div key={active.src} className="enter-fade relative aspect-[3/2] max-h-[82vh] w-full">
              <Image src={active.src} alt={active.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 flex items-center justify-center gap-4 font-serif text-sm tracking-[0.2em] text-ivory uppercase">
              <span key={active.src} className="enter-fade">
                {`${active.caption} · ${active.house}`}
              </span>
              {index >= 0 && (
                <span className="text-xs tracking-[0.1em] text-on-dark-muted">
                  {index + 1} / {sequence.length}
                </span>
              )}
            </figcaption>
            {sequence.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${arrowButton} left-2`}>
                  <ChevronLeft size={22} className="transition-transform duration-500 ease-soft group-hover:-translate-x-0.5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${arrowButton} right-2`}>
                  <ChevronRight size={22} className="transition-transform duration-500 ease-soft group-hover:translate-x-0.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-black/40 text-white transition-[background-color,rotate] duration-500 ease-soft hover:rotate-90 hover:bg-black/60"
            >
              <X size={20} />
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
