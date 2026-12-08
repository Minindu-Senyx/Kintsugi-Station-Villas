"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/lib/testimonials";

/*
 * One guest review at a time, set large. Guests are picked by name, or stepped
 * with the arrows, the arrow keys or a swipe. It never advances on its own:
 * moving text is hard to read, and it would pull focus from anyone using a
 * screen reader.
 */
export default function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = items.length;
  const current = items[index];

  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const arrow =
    "grid size-11 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors hover:border-gold hover:text-gold";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Guest reviews"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div aria-live="polite" className="min-h-[21rem] sm:min-h-[16rem] lg:min-h-[15rem]">
        {/* Keyed so each review remounts and rises in afresh. */}
        <figure key={index} aria-roledescription="slide" className="enter-rise">
          <span aria-hidden="true" className="block h-[2.4rem] font-serif text-[5rem] leading-none text-gold">
            &ldquo;
          </span>
          <blockquote className="font-serif text-[1.45rem] leading-[1.9rem] text-ink lg:text-[1.65rem] lg:leading-[2.2rem]">
            <p>{current.excerpt}</p>
          </blockquote>
          <figcaption className="mt-5 text-[0.8rem] leading-[1.2rem] text-muted">
            <span className="font-medium text-ink">{current.name}</span> · {current.date} · {current.stay}
            {current.translatedFrom && ` · Translated from ${current.translatedFrom}`}
          </figcaption>
        </figure>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <div role="group" aria-label="Choose a review" className="hidden flex-1 flex-wrap gap-x-5 lg:flex">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? "true" : undefined}
              className={`relative min-h-8 min-w-6 font-serif text-[0.95rem] transition-colors ${
                i === index ? "text-gold" : "text-muted hover:text-ink"
              }`}
            >
              {t.name}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-soft ${
                  i === index ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="mr-auto text-[0.75rem] tracking-[0.14em] text-muted lg:hidden">
          {index + 1} / {count}
        </p>
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrow}>
          <ChevronLeft className="size-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrow}>
          <ChevronRight className="size-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
