import Image from "next/image";
import Link from "next/link";
import SpaceExplorer from "@/components/villas/SpaceExplorer";
import VillaGalleryLightbox from "@/components/villas/VillaGalleryLightbox";
import { beachHouses, driveFromKandy, enquireHref, type BeachHouse } from "@/lib/beachHouses";
import { delay } from "@/lib/motion";

const eyebrow = "eyebrow text-[0.72rem] tracking-[0.2em] text-gold";
const h2 = "font-serif text-[2.2rem] leading-[1.1] text-ink sm:text-[2.5rem]";
const label = "eyebrow text-[0.7rem] tracking-[0.2em] text-muted";
const frame = "frame px-5 py-16 lg:px-[3.625rem] lg:py-[4.2rem]";

function Enquire({ name, className = "" }: { name: string; className?: string }) {
  return (
    <a href={enquireHref(name)} target="_blank" rel="noopener noreferrer" className={`sheen btn-primary ${className}`}>
      Ask on WhatsApp
      <span className="sr-only"> about {name} (opens in a new tab)</span>
    </a>
  );
}

/*
 * A beach house, on the Kandy villa page's layout. The 360° views, amenity
 * lists, rate and Airbnb button join it once the owners supply them.
 */
export default function BeachHouseView({ house }: { house: BeachHouse }) {
  const next = beachHouses[(beachHouses.indexOf(house) + 1) % beachHouses.length];

  return (
    <main id="main-content" tabIndex={-1} data-place="coast" className="bg-ivory text-ink">
      <section className="relative flex min-h-[36rem] flex-col overflow-hidden lg:h-[34rem] lg:min-h-0">
        <Image src={house.heroImage} alt={`${house.name}, a beach house in Trincomalee`} fill priority sizes="(min-width: 900px) 100vw, 230vw" className="enter-settle object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/20 lg:bg-[linear-gradient(90deg,rgba(14,18,16,0.7)_0%,rgba(14,18,16,0.35)_55%,rgba(14,18,16,0.1)_100%)]"
        />
        <div className="on-dark frame relative flex flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:pb-12 lg:justify-center lg:px-[3.625rem] lg:pt-16">
          <div className="max-w-2xl">
            <p style={delay(100)} className="enter-rise text-[0.72rem] uppercase leading-tight tracking-[0.2em] text-white/90">
              Trincomalee · Beach house
            </p>
            <h1 style={delay(200)} className="enter-rise mt-4 font-serif text-[2.8rem] leading-[1.05] text-white sm:text-[3.6rem] lg:text-[4.2rem]">
              {house.name}
            </h1>
            <p style={delay(320)} className="enter-rise mt-3 max-w-xl font-serif text-[1.2rem] italic leading-snug text-white/90">
              {house.tagline}
            </p>
            <div style={delay(520)} className="enter-rise mt-7 flex flex-wrap items-center gap-3">
              <Enquire name={house.name} />
              <a href="#spaces" className="flex h-[2.6rem] items-center border border-white/60 px-7 text-[0.85rem] text-white transition-colors hover:bg-white/15">
                See the spaces
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-linen">
        <div className="frame px-5 py-7 lg:px-[3.625rem]">
          <dl className="grid gap-6 sm:grid-cols-3 sm:divide-x sm:divide-line">
            {[
              { term: "Feature", value: house.feature, note: house.featureNote },
              { term: "Location", value: "Trincomalee coast", note: `From Kandy ${driveFromKandy}` },
              { term: "Booking", value: "Ask us", note: "Rates and dates on WhatsApp" },
            ].map((f) => (
              <div key={f.term} className="flex flex-col sm:px-5 sm:first:pl-0">
                <dt className={label}>{f.term}</dt>
                <dd className="mt-2 font-serif text-[1.3rem] leading-[1.15] text-ink">{f.value}</dd>
                <dd className="mt-1 text-[0.78rem] leading-[1.15rem] text-muted">{f.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className={frame}>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p data-reveal="up" className={eyebrow}>
                About the house
              </p>
              <h2 data-reveal="up" style={delay(100)} className={`mt-4 ${h2}`}>
                {house.name}
              </h2>
              <p data-reveal="up" style={delay(180)} className="mt-6 text-[1rem] leading-[1.6rem] text-ink-soft">
                {house.description}
              </p>
            </div>
            <div data-reveal="image" style={delay(150)} className="relative aspect-[16/11] w-full overflow-hidden lg:col-span-7">
              <Image src={house.aboutImage.src} alt={house.aboutImage.alt} fill sizes="(min-width: 900px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="spaces" className="scroll-mt-16 border-t border-line">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            Step inside
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mb-10 mt-4 ${h2}`}>
            The spaces
          </h2>
          <SpaceExplorer spaces={house.spaces} />
        </div>
      </section>

      <section className="border-t border-line bg-linen">
        <div className={frame}>
          <p data-reveal="up" className={eyebrow}>
            Photographs
          </p>
          <h2 data-reveal="up" style={delay(100)} className={`mb-10 mt-4 ${h2}`}>
            {house.name} in pictures
          </h2>
          <VillaGalleryLightbox photos={house.gallery} />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="frame grid gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:px-[3.625rem] lg:py-[3.6rem]">
          <div data-reveal="up">
            <p className={eyebrow}>Also on the coast</p>
            <h2 className="mt-4 font-serif text-[1.9rem] leading-[1.1] text-ink">{next.name}</h2>
            <p className="mt-3 text-[1rem] leading-[1.5rem] text-ink-soft">{next.short}</p>
            <p className="mt-4">
              <Link href={`/villas/${next.slug}`} className="inline-flex min-h-6 items-center text-[0.88rem] font-medium text-gold underline underline-offset-4 hover:text-gold-hover">
                View {next.name}
              </Link>
            </p>
          </div>
          <div data-reveal="up" style={delay(120)} className="lg:border-l lg:border-line lg:pl-16">
            <p className={eyebrow}>Reserve</p>
            <h2 className="mt-4 font-serif text-[1.9rem] leading-[1.1] text-ink">Stay at {house.name}</h2>
            <p className="mt-2 text-[1rem] leading-[1.5rem] text-ink-soft">Message us for rates and free dates.</p>
            <Enquire name={house.name} className="mt-5" />
          </div>
        </div>
      </section>
    </main>
  );
}
