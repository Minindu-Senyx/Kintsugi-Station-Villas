import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import HouseCards from "@/components/beach/HouseCards";
import { beachHouses, driveFromKandy, enquireHref } from "@/lib/beachHouses";
import { delay } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "Beach Houses in Trincomalee",
  description: "Four beach houses on the Trincomalee coast, Sri Lanka: 232-K, 234-K, 238-K and 252. Each is let to one party at a time.",
  path: "/trincomalee",
  image: { url: "/assets/images/villas/252/252-boats.webp", alt: "Fishing boats on the beach seen through a window at 252" },
});

const eyebrow = "eyebrow text-[0.72rem] tracking-[0.2em] text-gold";
const h2 = "font-serif text-[2.2rem] leading-[1.1] text-ink sm:text-[2.5rem]";
const frame = "frame px-5 py-16 lg:px-[3.625rem] lg:py-[4.2rem]";
const textLink = "inline-flex min-h-6 items-center text-[0.88rem] font-medium text-gold underline underline-offset-4 hover:text-gold-hover";

export default function TrincomaleePage() {
  return (
    <main id="main-content" tabIndex={-1} data-place="coast" className="bg-ivory text-ink">
      <section>
        <div className="relative h-[22rem] overflow-hidden lg:h-[26rem]">
          <Image src="/assets/images/villas/252/252-boats.webp" alt="Fishing boats on the beach seen through a window at 252" fill priority sizes="100vw" className="enter-settle object-cover object-[50%_62%]" />
        </div>
        <div className="frame grid gap-5 px-5 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12 lg:px-[3.625rem]">
          <h1 style={delay(150)} className="enter-rise font-serif text-[2.5rem] leading-[1.05] sm:text-[3.2rem]">
            Four beach houses in Trincomalee
          </h1>
          <div style={delay(300)} className="enter-rise">
            <p className="text-[1rem] leading-[1.5rem] text-ink-soft">
              Courtyard houses on the east coast, close to the sand. Each house is yours alone for your stay.
            </p>
            <a href="#book" className="sheen btn-primary mt-5">
              Ask about a stay
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            Location
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mt-4 ${h2}`}>
            Where the houses are
          </h2>
          <p data-reveal="up" style={delay(180)} className="mt-6 font-serif text-[2.8rem] leading-[1.05] text-gold sm:text-[4.5rem]">
            Trincomalee coast
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <div data-reveal="up" className="bg-linen p-8 lg:self-center">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 text-[0.95rem]">
                <dt className="text-muted">From Kandy</dt>
                <dd>{driveFromKandy}</dd>
                <dt className="text-muted">Booking</dt>
                <dd>Message us for rates and dates</dd>
              </dl>
              <p className="mt-6">
                <Link href="/contact#trincomalee" className={textLink}>
                  Getting there
                </Link>
              </p>
            </div>
            <div data-reveal="image" className="relative min-h-[18rem] overflow-hidden">
              <Image src="/assets/images/villas/234-k/234-k-upper-deck.webp" alt="The upper deck at 234-K, looking over the sea" fill sizes="(min-width: 900px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-linen">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            The houses
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mb-10 mt-4 ${h2}`}>
            Four houses by the sea
          </h2>
          <HouseCards />
        </div>
      </section>

      {/* One house a chapter: each photograph slides up over the last. */}
      <section className="border-t border-line">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            Inside
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mb-10 mt-4 ${h2}`}>
            From the courtyard to the sand
          </h2>
          <div className="flex flex-col gap-[18svh]">
            {beachHouses.map((house, i) => (
              <article key={house.slug} className="sticky top-24 h-[70svh] min-h-[22rem] overflow-hidden bg-linen">
                <Image src={house.heroImage} alt="" fill sizes="(min-width: 900px) 90vw, 230vw" className="object-cover" />
                <div className="absolute inset-x-4 top-4 bg-ivory p-5 sm:right-auto sm:max-w-[22rem]">
                  <p className="text-[0.72rem] tracking-[0.2em] text-gold">
                    0{i + 1} / 0{beachHouses.length}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.5rem] leading-tight">{house.name}</h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.4rem] text-ink-soft">{house.short}</p>
                  <p className="mt-2">
                    <Link href={`/villas/${house.slug}`} className={textLink}>
                      View {house.name}
                    </Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-16 border-t border-line bg-linen">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            Reserve
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mt-4 ${h2}`}>
            Book a beach house
          </h2>
          <p data-reveal="up" style={delay(150)} className="mt-3 text-[1rem] text-ink-soft">
            Message us for rates and free dates.
          </p>
          <ul className="mt-8 border-b border-line">
            {beachHouses.map((house) => (
              <li key={house.slug} className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5">
                <div>
                  <h3 className="font-serif text-[1.45rem] leading-none">{house.name}</h3>
                  <p className="mt-2 text-[0.85rem] text-ink-soft">{house.feature}</p>
                </div>
                <a href={enquireHref(house.name)} target="_blank" rel="noopener noreferrer" className="sheen btn-primary">
                  Ask on WhatsApp
                  <span className="sr-only"> about {house.name} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
