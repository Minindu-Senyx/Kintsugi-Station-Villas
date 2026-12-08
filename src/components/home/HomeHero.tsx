import Image from "next/image";
import Link from "next/link";
import { airbnbListings, bookHref } from "@/lib/booking";
import { delay } from "@/lib/motion";

const doors = [
  {
    href: "/kandy",
    name: "Kandy",
    tag: "In the hills",
    detail: `Avalon Villa and Villa Acland · from USD ${airbnbListings.acland.nightlyUSD} a night`,
    src: "/assets/images/villas/acland/acland-exterior-garden.webp",
    alt: "Villa Acland from the garden, its teal walls and balcony among tall trees",
    position: "50% 45%",
    tagColour: "bg-[#816430]",
    sizes: "(min-width: 900px) 70vw, 120vw",
  },
  {
    href: "/trincomalee",
    name: "Trincomalee",
    tag: "On the beach",
    detail: "Four beach houses",
    src: "/assets/images/villas/238-k/238-k-pool.webp",
    alt: "Plunge pool and timber deck under palms at 238-K, with the sea beyond",
    position: "40% 50%",
    tagColour: "bg-[#2c5877]",
    sizes: "(min-width: 900px) 70vw, 120vw",
  },
];

/*
 * One photo panel per place, each a link; Kandy's is the wider one. Phones read
 * the headline first, then the panels; from 900px the panels come first and the
 * headline row sits under them, all within the first screen.
 */
export default function HomeHero() {
  return (
    <section className="flex flex-col bg-ivory lg:h-[calc(100svh-5.25rem)] lg:min-h-[32rem]">
      <div className="frame flex flex-col gap-4 px-5 py-6 lg:order-2 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-[3.625rem] lg:py-[1.4rem]">
        <div>
          <h1 style={delay(150)} className="enter-rise font-serif text-[2.25rem] leading-[1.05] text-ink lg:text-[clamp(2rem,3.75vw,2.7rem)]">
            Private villas in Kandy and Trincomalee
          </h1>
          <p style={delay(300)} className="enter-rise mt-2 text-[1rem] leading-[1.5rem] text-ink-soft lg:text-[0.85rem]">
            Each villa and house is let to one party at a time.
          </p>
        </div>
        <Link href={bookHref} className="sheen btn-primary shrink-0">
          Book on Airbnb
        </Link>
      </div>

      <div className="grid grid-rows-[18.75rem_14.5rem] gap-1.5 lg:order-1 lg:min-h-0 lg:flex-1 lg:grid-cols-[3fr_2fr] lg:grid-rows-1">
        {doors.map((door) => (
          <Link key={door.href} href={door.href} className="on-dark group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
            <Image
              src={door.src}
              alt={door.alt}
              fill
              priority
              sizes={door.sizes}
              style={{ objectPosition: door.position }}
              className="enter-settle object-cover transition-[scale] duration-700 ease-soft group-hover:scale-[1.03]"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,14,18,0.78)_0%,rgba(8,14,18,0.2)_45%,rgba(8,14,18,0)_70%)]" />
            <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white lg:inset-x-[1.8rem] lg:bottom-[1.8rem]">
              <span>
                <span className={`inline-block px-2.5 py-1.5 text-[0.7rem] uppercase leading-none tracking-[0.18em] ${door.tagColour}`}>
                  {door.tag}
                </span>
                <span className="mt-3 block font-serif text-[2.8rem] leading-none lg:text-[clamp(2.6rem,5.2vw,4rem)]">{door.name}</span>
                <span className="mt-2 block text-[0.9rem] text-white/90">{door.detail}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden size-[2.9rem] shrink-0 place-items-center rounded-full border border-white/80 text-[1.1rem] transition-colors group-hover:bg-white/20 xl:grid"
              >
                &rarr;
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
