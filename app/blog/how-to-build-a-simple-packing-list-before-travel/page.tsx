import Link from "next/link";

export default function BlogPostPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <article className="mx-auto max-w-3xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "How to make a travel checklist",
              step: [
                { "@type": "HowToStep", name: "Start with the trip", text: "Note how many days you will be away, the weather, your activities, and whether laundry is available." },
                { "@type": "HowToStep", name: "List clothing basics", text: "Shirts, pants or shorts, underwear, socks, sleepwear, and a travel outfit. Laundry access reduces how much you carry on longer trips." },
                { "@type": "HowToStep", name: "Add toiletries and medication", text: "Toothbrush, toothpaste, deodorant, skincare, hair care, prescriptions, and a small first aid backup." },
                { "@type": "HowToStep", name: "Add tech and documents", text: "Chargers, power banks, headphones, ID, travel confirmations, cards, and insurance information." },
                { "@type": "HowToStep", name: "Add destination-specific items", text: "Beach trips may need sunscreen and sandals, outdoor trips bug spray and trail shoes, business trips nicer outfits and work gear." },
              ],
            }),
          }}
        />

        <Link
          href="/blog"
          className="text-sm font-semibold text-amber-300 hover:text-amber-200"
        >
          ← Back to Blog
        </Link>

        <header className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Travel Guide
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            How to Make a Travel Checklist
          </h1>

          <p className="mt-5 text-lg leading-8 text-zinc-300">
            A travel checklist works when it matches the trip: length, weather, destination type, laundry access, and travel style. Copy the checklist below, then adjust it with the steps that follow.
          </p>
        </header>


        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold text-white">
            Copyable travel checklist
          </h2>
          <p className="mt-3 leading-7 text-zinc-300">
            Copy this into your notes app and delete what your trip does not
            need. Want it sized to your trip length and weather instead? The{" "}
            <Link
              href="/packing-list-generator"
              className="font-semibold text-amber-300 hover:text-amber-200"
            >
              Packing List Generator
            </Link>{" "}
            builds one for you.
          </p>
          <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-5 font-mono text-sm leading-7 text-zinc-200">{`TRAVEL CHECKLIST
Documents & money
[ ] ID / passport
[ ] Travel confirmations (flight, hotel, rental)
[ ] Payment cards + small cash
[ ] Insurance information

Clothing
[ ] Travel outfit
[ ] Shirts (one per day, fewer with laundry)
[ ] Pants / shorts
[ ] Underwear + socks
[ ] Sleepwear
[ ] Weather layer (jacket, rain shell, or swimwear)

Toiletries & health
[ ] Toothbrush + toothpaste
[ ] Deodorant + skincare
[ ] Prescriptions + small first aid backup

Tech
[ ] Phone charger
[ ] Power bank + cable
[ ] Headphones

Before you leave
[ ] Chargers and documents in carry-on, not checked bag
[ ] Home locked, mail/pauses handled`}</pre>
        </section>

        <section className="mt-10 space-y-6 text-zinc-300">
          <p className="leading-8">A good packing list starts with the trip, not the suitcase. Before choosing what to pack, think about how many days you will be away, the weather, your activities, and whether laundry is available.</p>

          <p className="leading-8">Start with clothing basics: shirts, pants or shorts, underwear, socks, sleepwear, and a travel outfit. For longer trips, laundry access can reduce how much you need to carry.</p>

          <p className="leading-8">Next, add toiletries and medication. Keep these simple but complete: toothbrush, toothpaste, deodorant, skincare, hair care, prescriptions, and a small first aid backup.</p>

          <p className="leading-8">Then add tech and documents. Chargers, power banks, headphones, ID, travel confirmations, cards, and insurance information are easy to forget because they are small.</p>

          <p className="leading-8">Finally, add destination-specific items. Beach trips may need sunscreen and sandals. Outdoor trips may need bug spray and trail shoes. Business trips may need nicer outfits and work gear.</p>

          <div className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-6">
            <h2 className="text-xl font-bold text-white">
              Try the free calculator
            </h2>

            <p className="mt-3 leading-7">
              Use this Goodfolk Toolbox calculator to make the planning step faster.
            </p>

            <Link
              href="/packing-list-generator"
              className="mt-5 inline-block rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Open Packing List Generator
            </Link>
          </div>


          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-bold text-white">
              More travel planning tools
            </h2>
            <ul className="mt-4 space-y-2 leading-7">
              <li>
                <Link href="/trip-budget-calculator" className="font-semibold text-amber-300 hover:text-amber-200">
                  Trip Budget Calculator
                </Link>{" "}
                — estimate the full cost of the trip before you book.
              </li>
              <li>
                <Link href="/flight-layover-calculator" className="font-semibold text-amber-300 hover:text-amber-200">
                  Flight Layover Calculator
                </Link>{" "}
                — check whether a connection leaves enough time.
              </li>
              <li>
                <Link href="/travel-day-cost-calculator" className="font-semibold text-amber-300 hover:text-amber-200">
                  Travel Day Cost Calculator
                </Link>{" "}
                — work out what each day on the road costs.
              </li>
              <li>
                <Link href="/road-trip-gas-calculator" className="font-semibold text-amber-300 hover:text-amber-200">
                  Road Trip Gas Calculator
                </Link>{" "}
                — estimate fuel cost for driving trips.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm leading-7 text-zinc-300">
            This guide is for general planning and educational use. Always check details for your specific situation before making financial, health, travel, or business decisions.
          </div>
        </section>
      </article>
    </main>
  );
}
