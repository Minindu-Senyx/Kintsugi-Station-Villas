import Image from "next/image";
import Link from "next/link";
import { beachHouses } from "@/lib/beachHouses";
import { delay } from "@/lib/motion";

/** The four beach houses side by side, each card a link to its own page. */
export default function HouseCards() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {beachHouses.map((house, i) => (
        <li key={house.slug} data-reveal="up" style={delay(i * 100)}>
          <Link href={`/villas/${house.slug}`} className="group block transition-[translate] duration-500 ease-soft hover:-translate-y-0.5">
            <span className="relative block aspect-[3/4] overflow-hidden">
              <Image
                src={house.cardImage}
                alt=""
                fill
                sizes="(min-width: 900px) 46vw, 100vw"
                className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-4 block font-serif text-[1.5rem] leading-none text-ink">{house.name}</span>
            <span className="mt-2 block text-[0.85rem] leading-[1.3rem] text-ink-soft">{house.feature}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
