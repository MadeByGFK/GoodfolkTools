/**
 * Referral banner for Iron Will Fitness Club (Mitch's coaching club).
 * Banner images and the join link are the embed snippets from the club's
 * partner page — the image is served by the club so creative stays current.
 * House rule from the partner page: always disclose the $35/mo referral
 * earnings next to the banner.
 */

const JOIN_URL = "https://clubber.ironwillfitnessclub.com/join/KOLBY-3";
const ALT =
  "Iron Will Fitness Club — a real coach by text. Get $20 off your first month.";

function Disclosure() {
  return (
    <p className="mt-3 text-xs text-zinc-500">
      My coach Mitch runs Iron Will Fitness Club. Join through this banner and
      you get $20 off your first month — and I earn $35/mo for as long as you
      stay.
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
            src="https://clubber.ironwillfitnessclub.com/referral-banners/medium-rectangle"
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
          src="https://clubber.ironwillfitnessclub.com/referral-banners/leaderboard"
          width={728}
          height={90}
          alt={ALT}
          className="hidden max-w-full rounded-xl sm:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://clubber.ironwillfitnessclub.com/referral-banners/mobile-banner"
          width={320}
          height={100}
          alt={ALT}
          className="max-w-full rounded-xl sm:hidden"
        />
      </a>
      <Disclosure />
    </aside>
  );
}
