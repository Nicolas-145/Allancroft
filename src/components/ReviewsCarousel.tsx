import { useReducedMotion } from "framer-motion";
import { REVIEWS } from "../data/site";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { fmt, type Locale } from "../i18n/utils";

const SECONDS_PER_CARD = 8;

interface Props {
  lang: Locale;
}

/**
 * Continuous right-to-left marquee of review cards. Pauses on hover or
 * keyboard focus, and degrades to a static grid under prefers-reduced-motion.
 */
export default function ReviewsCarousel({ lang }: Props) {
  const dict = lang === "fr" ? fr : en;
  const reduce = useReducedMotion();

  // Reduced motion: render every review as a plain, non-animated grid.
  if (reduce) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r) => (
          <ReviewCard key={r.author} review={r} dict={dict} />
        ))}
      </div>
    );
  }

  const duration = REVIEWS.length * SECONDS_PER_CARD;

  return (
    <div className="marquee-fade carousel-wrap overflow-hidden">
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${duration}s` }}
        role="group"
        aria-label={dict.reviews.groupAriaLabel}
        tabIndex={0}
      >
        {[...REVIEWS, ...REVIEWS].map((r, i) => (
          <div
            key={`${r.author}-${i}`}
            className="mr-6 w-[300px] shrink-0 sm:w-[360px]"
            aria-hidden={i >= REVIEWS.length}
          >
            <ReviewCard review={r} dict={dict} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewCard({
  review,
  dict,
}: {
  review: { author: string; stars: number; text: string };
  dict: typeof en | typeof fr;
}) {
  return (
    <figure className="card lift-card flex h-full flex-col p-6">
      <div className="flex items-center gap-0.5 text-[var(--orange)]" aria-label={fmt(dict.reviews.starsAriaLabel, { stars: review.stars })}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={i < review.stars ? "currentColor" : "none"} aria-hidden="true">
            <path
              d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 line-clamp-5 flex-1 leading-relaxed text-[var(--text-strong)]">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--peach)] font-semibold text-[var(--orange-dark)]">
          {review.author.charAt(0)}
        </span>
        <span>
          <span className="block font-semibold text-[var(--text-strong)]">{review.author}</span>
          <span className="block text-sm text-[var(--text)]">{dict.reviews.googleReviewLabel}</span>
        </span>
      </figcaption>
    </figure>
  );
}
