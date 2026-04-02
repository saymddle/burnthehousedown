import Link from "next/link";

export default function HomePage() {
  const featuredItems = [
    {
      name: "Brisket",
      description: "Slow-smoked, sliced thick",
    },
    {
      name: "Ribs",
      description: "Fall-off-the-bone heat",
    },
    {
      name: "Pulled Pork",
      description: "Tender, smoky, loaded with bark",
    },
    {
      name: "Monster Sandwich",
      description: "Stacked, sauced, reckless",
    },
    {
      name: "Hog Dog",
      description: "Snapped hot, buried in smoke",
    },
    {
      name: "Smokehouse Stack",
      description: "Meat-on-meat with no restraint",
    },
  ];

  return (
    <div className="bg-black">
      <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-5 py-20 sm:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,26,0.24),transparent_30%),radial-gradient(circle_at_bottom,rgba(198,61,15,0.16),transparent_34%),linear-gradient(180deg,#130703_0%,#080808_48%,#020202_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent"
        />

        <div className="container-shell relative flex flex-col items-center text-center">
          <div className="max-w-5xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.42em] text-gray-500">
            FROM ASHES WE RISE
          </p>
          <span className="inline-flex rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-500">
            Texas-Style Smoked BBQ
          </span>
          <h1 className="mx-auto max-w-5xl text-4xl font-bold uppercase tracking-[0.06em] text-foreground md:text-5xl">
            TENDERLICIOUS BRISKET
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Sliced thick. Smoked low. Dripping with flavor.
          </p>

          <div className="mx-auto flex w-full max-w-md flex-col gap-4 md:flex-row md:justify-center">
            <Link
              href="#location"
              className="btn-primary"
            >
              Find the Truck
            </Link>
            <Link
              href="/preorder"
              className="btn-secondary"
            >
              Preorder Now
            </Link>
          </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#111111] px-5 py-4 sm:px-8">
        <p className="text-center text-sm font-semibold text-gray-300">
          Come early — we will sell out • Augusta Saturday Market • 8AM - 2PM
        </p>
      </section>

      <section className="section-lg px-5 sm:px-8">
        <div className="container-shell">
          <div className="space-y-4 pb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-gray-500">
              Smoked Favorites
            </p>
            <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
              Featured Fire
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {featuredItems.map((item) => (
              <article
                key={item.name}
                className="panel-card"
              >
                <p className="text-lg font-bold uppercase tracking-[0.08em] text-foreground">
                  {item.name}
                </p>
                <p className="mt-3 text-base text-gray-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="section-lg px-5 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-xl border border-orange-500/30 bg-[linear-gradient(180deg,rgba(255,107,26,0.08),rgba(255,107,26,0.02))] px-6 py-16 text-center shadow-fire sm:px-10">
          <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-gray-500">
            Today&apos;s Stop
          </p>
          <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
            Where We&apos;re Burning Today
          </h2>
          </div>

          <div className="mt-10 space-y-4">
            <p className="text-2xl font-bold uppercase tracking-[0.08em] text-foreground md:text-3xl">
              Augusta Saturday Market
            </p>
            <p className="text-lg text-gray-400">
              Riverwalk
            </p>
            <p className="text-lg text-gray-400">
              8th &amp; Reynolds
            </p>
            <p className="text-base font-semibold text-orange-500">
              8AM - 2PM
            </p>
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-4 md:max-w-xl md:flex-row md:justify-center">
            <a
              href="https://maps.google.com/?q=8th%20and%20Reynolds%20Augusta%20GA"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Get Directions
            </a>
            <a
              href="tel:7062502565"
              className="btn-secondary"
            >
              Call Now (706-250-2565)
            </a>
          </div>
        </div>
      </section>

      <section className="section-lg px-5 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-gray-500">
            Fast Pickup
          </p>
          <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
            Skip the Line
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Text your order. Pick it up hot and ready.
          </p>
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-4 md:max-w-xl md:flex-row md:justify-center">
            <a
              href="tel:7062502565"
              className="btn-primary"
            >
              Call Now
            </a>
            <a
              href="sms:7062502565"
              className="btn-secondary"
            >
              Text Order
            </a>
          </div>
        </div>
      </section>

      <section className="section-lg px-5 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-base text-gray-300 md:text-lg">
            From ashes we rise. From flames we cook.
            <br />
            If it&apos;s not bold, it doesn&apos;t make the menu.
          </p>
        </div>
      </section>

      <section className="section-lg px-5 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-xl border border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,107,26,0.06))] px-6 py-16 text-center sm:px-10">
          <div className="space-y-6">
          <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
            Follow the smoke. If you smell it... you close.
          </h2>
          <div className="mx-auto w-full max-w-sm">
            <Link
              href="#location"
              className="btn-primary"
            >
              Find the Truck
            </Link>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
