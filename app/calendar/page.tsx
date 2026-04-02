import Link from "next/link";

type ScheduleItem = {
  date: string;
  location: string;
  address: string;
  time: string;
  featured?: boolean;
};

const schedule: ScheduleItem[] = [
  {
    date: "Saturday",
    location: "Augusta Saturday Market",
    address: "8th & Reynolds, Downtown Augusta",
    time: "8AM – 2PM",
    featured: true,
  },
  {
    date: "Sunday",
    location: "Riverwalk Pop-Up",
    address: "Downtown Augusta",
    time: "11AM – 4PM",
  },
  {
    date: "Wednesday",
    location: "Midweek Smoke Stop",
    address: "Location TBA",
    time: "12PM – 6PM",
  },
];

const featuredStop = schedule.find((item) => item.featured) ?? schedule[0];

function ScheduleCard({ date, location, address, time }: ScheduleItem) {
  return (
    <article className="panel-card">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">
        {date}
      </p>
      <h3 className="mt-4 text-2xl font-bold uppercase tracking-[0.08em] text-foreground">
        {location}
      </h3>
      <p className="mt-3 text-base text-gray-300">{address}</p>
      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-gray-400">
        {time}
      </p>
    </article>
  );
}

export default function CalendarPage() {
  return (
    <div className="bg-black px-5 py-20 sm:px-8">
      <div className="container-shell">
        <section className="section-md pt-12 text-center">
          <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.42em] text-gray-500">
            Burn The House Down
          </p>
          <h1 className="text-4xl font-bold uppercase tracking-[0.06em] text-foreground md:text-5xl">
            Find the Fire
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Follow the smoke. We don&apos;t stay in one place.
          </p>
          </div>
        </section>

        <section className="section-lg">
          <div className="mx-auto max-w-5xl rounded-xl border border-orange-500 bg-[linear-gradient(180deg,rgba(255,107,26,0.1),rgba(255,107,26,0.03))] px-6 py-16 text-center shadow-fire sm:px-10">
            <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.42em] text-gray-500">
              TODAY
            </p>
            <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
              {featuredStop.location}
            </h2>
            <p className="text-lg text-gray-400">
              {featuredStop.address}
            </p>
            <p className="text-base font-semibold text-orange-500">
              {featuredStop.time}
            </p>
            </div>

            <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-4 md:max-w-xl md:flex-row md:justify-center">
              <a
                href="https://maps.google.com/?q=8th%20and%20Reynolds%20Downtown%20Augusta"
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

        <section className="section-md">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-ember/80 to-transparent" />
            <h2 className="text-lg font-semibold uppercase tracking-[0.22em] text-orange-500">
              Full Schedule
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {schedule.map((stop) => (
              <ScheduleCard key={`${stop.date}-${stop.location}`} {...stop} />
            ))}
          </div>
        </section>

        <section className="section-lg">
          <div className="mx-auto max-w-5xl rounded-xl border border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,107,26,0.06))] px-6 py-16 text-center sm:px-10">
            <p className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
              Come early. We will sell out.
            </p>

            <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-4 md:max-w-xl md:flex-row md:justify-center">
              <a
                href="https://maps.google.com/?q=8th%20and%20Reynolds%20Downtown%20Augusta"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Find Us Today
              </a>
              <Link
                href="/preorder"
                className="btn-secondary"
              >
                Preorder Now
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Later: replace the hardcoded `featured` flag with date-based logic so today's stop
// is selected automatically from the schedule source.
