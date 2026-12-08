import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { QuoteMark } from "@/components/brand/QuoteMark";
import { founders } from "@/lib/founders";
import styles from "./about.module.css";
import { team, teamPhoto } from "@/lib/team";

export const metadata: Metadata = pageMetadata({
  title: "Our Story: Restored Villas in Kandy",
  description:
    "Two restored private villas on a quiet, tree-filled Kandy hillside, a short walk from the Temple of the Tooth and the heart of town.",
  path: "/about",
});

const materials = [
  {
    src: "/assets/images/villas/acland/acland-bedroom-bed.webp",
    alt: "Teak headboard and timber furniture in the bedroom at Villa Acland",
    title: "Reclaimed Ceylon Teak",
    text: "Heritage timber, given new life. Each beam carries a story, shaped by time, weather and craftsmanship.",
  },
  {
    src: "/assets/images/grounds/entrance-path.webp",
    alt: "Stone path beside a moss-covered stone wall at the entrance to Kintsugi Station",
    title: "Hand-Chiseled River Stone",
    text: "Locally sourced stone, shaped by hand, grounding the villa in the landscape it belongs to.",
  },
  {
    src: "/assets/images/villas/acland/acland-balcony-canopy.webp",
    alt: "Looking down through the branches of a large tree from the balcony at Villa Acland",
    title: "Living with the Mist",
    text: "Open to the elements, designed to breathe with the hills, where changing light and mist are part of the home.",
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className={styles.eyebrow}>
      {children}
    </p>
  );
}

function Signoff({ children }: { children: React.ReactNode }) {
  return (
    <p
      className={styles.signoff}
    >
      <span aria-hidden="true" className={styles.goldLine} />
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          About
        </p>
        <h1
          className={styles.heroTitle}
        >
          Restored Homes in the Kandy Hills
        </h1>
        <p className={styles.heroIntro}>
          Two private hillside villas surrounded by lush forest canopy, just a short walk from the Temple of the Tooth and the centre of Kandy.
        </p>
        <div className={styles.heroImage}>
          <Image
            src="/assets/images/grounds/entrance-gate.webp"
            alt="The open gate and stone path at the entrance to Kintsugi Station"
            fill
            preload
            sizes="(min-width: 900px) 90vw, 100vw"
            className={styles.cover}
          />
        </div>
      </section>

      {/* Our Story */}
      <section className={styles.story}>
        <div
          className={styles.storyImage}
        >
          <Image
            src="/assets/images/villas/acland/acland-exterior-balcony.webp"
            alt="The balcony and teal walls of Villa Acland, seen through the leaves"
            fill
            sizes="(min-width: 900px) 55vw, 100vw"
            className={styles.cover}
          />
        </div>
        <div className={styles.storyCopy}>
          <div className={styles.copyInner}>
            <Label>Our Story</Label>
            <h2 className={styles.sectionTitle}>
              A Quiet Sanctuary,
              <br />
              Minutes from the Centre
            </h2>
            <div className={styles.prose}>
              <p>
                Kintsugi Station was born from a love of restoring characterful old homes rather than replacing them —
                preserving original Ceylon teak, hand-laid stone and wide open verandas while thoughtfully updating every
                room for today&rsquo;s traveller.
              </p>
              <p>
                Set among mature trees on a tranquil Kandy hillside, Avalon Villa and Villa Acland feel like a hidden
                forest retreat: mornings begin with mountain mist drifting over the Hanthana range, birdsong in the
                canopy and monkeys passing through the garden.
              </p>
              <p>
                Yet step outside the gate and Kandy is right at your feet — the Temple of the Tooth, Kandy Lake and
                the city&rsquo;s cafés, shops and cultural landmarks are all just a short walk down the hill.
              </p>
            </div>
            <div className={styles.signature}>
              <Signoff>At Home in Kandy</Signoff>
            </div>
          </div>
        </div>
      </section>

      {/* The Founders */}
      <section className={styles.founders}>
        <div className={styles.founderGrid}>
          <div className={styles.portrait}>
            <Image
              src={founders.photo.src}
              alt={founders.photo.alt}
              fill
              sizes="(min-width: 900px) 25vw, 100vw"
              className={styles.portraitPhoto}
            />
          </div>
          <div className={styles.founderCopy}>
            <Label>The Founders</Label>
            <h2 className={styles.sectionTitle}>
              At Home in Sri Lanka
              <br />
              Since 2011
            </h2>
            <div className={styles.prose}>
              {founders.bio.map((paragraph) => (
                <p key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className={styles.signature}>
              <Signoff>{founders.names || "A New Lease of Life"}</Signoff>
            </div>
          </div>
        </div>
      </section>

      {/* Craft & Materials */}
      <section className={styles.materials}>
        <Label>Craft &amp; Materials</Label>
        <h2 className={styles.materialsTitle}>
          Rooted in Place, Crafted for a Kinder Tomorrow.
        </h2>
        <div className={styles.materialGrid}>
          {materials.map((item) => (
            <article key={item.title} className={styles.material}>
              <div className={styles.materialImage}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 28vw, 100vw"
                  className={styles.cover}
                />
              </div>
              <div className={styles.materialCopy}>
                <h3 className={styles.materialTitle}>{item.title}</h3>
                <p className={styles.bodyCopy}>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The Host Experience */}
      <section className={styles.hosting}>
        <div className={styles.hostImage}>
          <Image
            src="/assets/images/villas/avalon/avalon-veranda-dining.webp"
            alt="Dining table on the covered veranda at Avalon Villa, open to the garden"
            fill
            sizes="(min-width: 900px) 44vw, 100vw"
            className={styles.cover}
          />
        </div>
        <div className={styles.hostCopy}>
          <Label>The Host Experience</Label>
          <h2 className={styles.sectionTitle}>
            Thoughtful Living,
            <br />
            Exclusively Yours
          </h2>
          <p className={styles.bodyCopy}>
            Breakfast is included every morning, with home-cooked Sri Lankan meals or a private chef on request, a daily
            Ceylon tea ritual, and the whole villa to yourselves, one party at a time. Every detail is there for a
            slower, more meaningful stay.
          </p>
          <div className={styles.signature}>
            <Signoff>A More Human Way to Travel</Signoff>
          </div>
        </div>
      </section>

      {/* The People Behind Your Stay */}
      <section className={styles.team}>
        <div className={styles.teamGrid}>
          <div className={styles.teamContent}>
            <div className={styles.teamHeading}>
              <Label>The People Behind Your Stay</Label>
              <h2 className={styles.sectionTitle}>
                Meet the Kandy Team
              </h2>
            </div>
            <div className={styles.teamCopy}>
              <ul className={styles.teamList}>
                {team.map((member) => (
                  <li key={member.name} className={styles.teamMember}>
                    {member.quote ? (
                      <blockquote>
                        <QuoteMark className={styles.quoteMark} />
                        <p className={styles.quote}>
                          {member.quote}
                        </p>
                      </blockquote>
                    ) : (
                      <p className={styles.bodyCopy}>{member.about}</p>
                    )}
                    <p className={styles.teamName}>
                      {member.name}
                      <span className={styles.role}> · {member.role}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.teamPortrait}>
            <Image
              src={teamPhoto.src}
              alt={teamPhoto.alt}
              fill
              sizes="(min-width: 900px) 28vw, 100vw"
              className={styles.teamPortraitPhoto}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
