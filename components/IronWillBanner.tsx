/**
 * Referral banner for Iron Will Fitness Club (Mitch's coaching club).
 * Join link is Kolby's partner link from the club's partner page.
 * Banner creative is self-hosted from public/ironwill/ (copied from the
 * club's embed snippets 2026-12-07) because the club's mobile-banner
 * endpoint 404s; the leaderboard and rectangle SVGs are self-contained.
 * On small screens the 300x250 rectangle stands in for the mobile banner.
 */

const JOIN_URL = "https://clubber.ironwillfitnessclub.com/join/KOLBY-3";
const ALT =
  "Iron Will Fitness Club — a real coach by text. Get $20 off your first month.";

function Disclosure() {
  return (
    <p className="mt-3 text-xs text-zinc-500">
      My coach Mitch runs Iron Will Fitness Club. Join through this banner and
      you get $20 off your first month.
    </p>
  );
}

export default function IronWillBanner({
  variant,
}: {
  variant: "wide" | "rectangle";
}) {
  if (variant === "rectangle") {
    return (
      <aside className="mt-12">
        <a
          href={JOIN_URL}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="inline-block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ironwill/medium-rectangle.svg"
            width={300}
            height={250}
            alt={ALT}
            className="rounded-xl"
          />
        </a>
        <Disclosure />
      </aside>
    );
  }

  return (
    <aside className="mt-16 text-center">
      <a
        href={JOIN_URL}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="inline-block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ironwill/leaderboard.svg"
          width={728}
          height={90}
          alt={ALT}
          className="hidden max-w-full rounded-xl sm:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ironwill/medium-rectangle.svg"
          width={300}
          height={250}
          alt={ALT}
          className="max-w-full rounded-xl sm:hidden"
        />
      </a>
      <Disclosure />
    </aside>
  );
}
