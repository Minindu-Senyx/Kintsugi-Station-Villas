import Image from "next/image";
import Link from "next/link";
import { beachHouses } from "@/lib/beachHouses";
import { delay } from "@/lib/motion";

/** Closes the Kandy pages: a sand band that points guests to the coast. */
export default function CoastBand() {
  return (
    <section data-place="coast" className="border-t border-line bg-linen">
      <div className="frame grid items-center gap-8 px-5 py-14 lg:grid-cols-[18rem_1fr] lg:gap-12 lg:px-[3.625rem]">
        <div data-reveal="up">
          <p className="eyebrow text-[0.72rem] tracking-[0.2em] text-gold">Also on the coast</p>
          <h2 className="mt-4 font-serif text-[1.9rem] leading-[1.1] text-ink">Four beach houses in Trincomalee</h2>
          <p className="mt-4">
            <Link href="/trincomalee" className="inline-flex min-h-6 items-center text-[0.88rem] font-medium text-gold underline underline-offset-4 hover:text-gold-hover">
              See the beach houses
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {beachHouses.slice(1).map((house, i) => (
            <div key={house.slug} data-reveal="image" style={delay(i * 100)} className="relative aspect-[4/3] overflow-hidden">
              <Image src={house.cardImage} alt={`${house.name}, ${house.feature.toLowerCase()}`} fill sizes="(min-width: 900px) 20vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
