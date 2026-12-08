import Image from "next/image";
import Link from "next/link";
import { beachHouses, enquireHref } from "@/lib/beachHouses";
import { airbnbListings, airbnbUrl, bookHref, discountNote } from "@/lib/booking";
import { delay } from "@/lib/motion";

const card = "flex flex-col border border-line bg-ivory";
const row = "group/row flex min-h-[3.6rem] items-center justify-between gap-4 border-t border-line transition-colors hover:text-gold";
const arrow = "text-muted transition-[translate,color] duration-300 ease-soft group-hover/row:translate-x-1 group-hover/row:text-gold";

function CardPhoto({ src, alt, place, line }: { src: string; alt: string; place: string; line: string }) {
  return (
    <div className="on-dark relative h-[12rem] overflow-hidden lg:h-[13.5rem]">
      <Image src={src} alt={alt} fill sizes="(min-width: 900px) 50vw, 100vw" className="object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,14,18,0.75)_0%,rgba(8,14,18,0)_65%)]" />
      <div className="absolute inset-x-6 bottom-5 text-white">
        <h3 className="font-serif text-[2rem] leading-none">{place}</h3>
        <p className="mt-2 text-[0.85rem] text-white/90">{line}</p>
      </div>
    </div>
  );
}

/** Booking, one card per place: Kandy books on Airbnb, the coast by message. */
export default function BookSection() {
  return (
    <section className="bg-ivory">
      <div className="frame px-5 py-16 lg:px-[3.625rem] lg:py-[4.2rem]">
        <div data-reveal="up" className="text-center">
          <h2 className="font-serif text-[2.2rem] leading-[1.1] text-ink sm:text-[2.5rem]">Book your stay</h2>
          <p className="mx-auto mt-3 max-w-[30rem] text-[1rem] leading-[1.55rem] text-ink-soft">
            Choose the hills or the beach. Each villa and house is let to one party at a time.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div data-reveal="up" className={card}>
            <CardPhoto
              src="/assets/images/villas/avalon/avalon-veranda-table.webp"
              alt="The covered veranda at Avalon Villa, set for dinner"
              place="Kandy"
              line="Booked securely on Airbnb"
            />
            <div className="flex flex-1 flex-col p-6">
              <ul className="border-b border-line">
                {(["avalon", "acland", "both"] as const).map((key) => (
                  <li key={key}>
                    <a href={airbnbUrl(key)} target="_blank" rel="noopener noreferrer" className={`${row} text-ink`}>
                      <span>
                        <span className="block text-[0.95rem]">{airbnbListings[key].name}</span>
                        <span className="block text-[0.78rem] text-muted">sleeps {airbnbListings[key].sleeps}</span>
                      </span>
                      <span className="flex items-baseline gap-3">
                        <span className="font-serif text-[1.35rem]">
                          USD {airbnbListings[key].nightlyUSD} <span className="font-sans text-[0.75rem] text-muted">/ night</span>
                        </span>
                        <span aria-hidden="true" className={arrow}>
                          &rarr;
                        </span>
                      </span>
                      <span className="sr-only">Book on Airbnb (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mb-6 mt-4 text-[0.85rem] text-ink-soft">{discountNote}.</p>
              <Link href={bookHref} className="sheen btn-primary mt-auto w-full">
                Book on Airbnb
              </Link>
            </div>
          </div>

          <div data-reveal="up" data-place="coast" style={delay(150)} className={card}>
            <CardPhoto
              src="/assets/images/villas/234-k/234-k-beach-door.webp"
              alt="A door and shuttered window at 234-K open onto the sand and sea"
              place="Trincomalee"
              line="Rates and dates by message"
            />
            <div className="flex flex-1 flex-col p-6">
              <ul className="border-b border-line">
                {beachHouses.map((house) => (
                  <li key={house.slug}>
                    <Link href={`/villas/${house.slug}`} className={`${row} text-ink`}>
                      <span>
                        <span className="block text-[0.95rem]">{house.name}</span>
                        <span className="block text-[0.78rem] text-muted">{house.feature}</span>
                      </span>
                      <span aria-hidden="true" className={arrow}>
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mb-6 mt-4 text-[0.85rem] text-ink-soft">Rates on request.</p>
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="sheen btn-primary mt-auto w-full">
                Ask on WhatsApp
                <span className="sr-only"> about the beach houses (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
