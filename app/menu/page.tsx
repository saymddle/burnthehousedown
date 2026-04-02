import Link from "next/link";

type MenuItem = {
  name: string;
  description: string;
  hot?: boolean;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
};

const categories: MenuCategory[] = [
  {
    title: "Signature Meats",
    items: [
      {
        name: "Brisket",
        description: "Sliced thick, smoked low, dripping with flavor",
        hot: true,
      },
      {
        name: "Ribs",
        description: "Fall-off-the-bone, glazed and fired",
        hot: true,
      },
      {
        name: "Pulled Pork",
        description: "Slow-cooked, shredded, sauced",
      },
    ],
  },
  {
    title: "Heavy Hitters",
    items: [
      {
        name: "Monster Sandwich",
        description: "Brisket, sausage, pulled pork, all stacked",
        hot: true,
      },
      {
        name: "Hog Dog",
        description: "Sausage piled with pulled pork and sauce",
      },
      {
        name: "Smokehouse Stack",
        description: "Mac and cheese topped with pulled pork",
      },
    ],
  },
  {
    title: "Grill Classics",
    items: [
      {
        name: "Smoked Wings",
        description: "Fire-kissed, juicy, and finished with bold seasoning",
      },
      {
        name: "Sausages (Pork or Beef)",
        description: "Snapped hot with deep smoke and serious bite",
      },
      {
        name: "Beef Hotdogs",
        description: "Griddled hard and loaded for crowd-pleasing damage",
      },
    ],
  },
  {
    title: "Sides",
    items: [
      {
        name: "Ooey Gooey Mac & Cheese",
        description: "Rich, creamy, and built to carry smoke",
      },
      {
        name: "Seasoned Collard Greens",
        description: "Slow-simmered greens with savory depth",
      },
      {
        name: "Savory Baked Beans",
        description: "Sweet heat, smoky beans, and backyard comfort",
      },
    ],
  },
];

function MenuCategorySection({ title, items }: MenuCategory) {
  return (
    <section className="section-md">
      <div className="container-shell">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-ember/80 to-transparent" />
          <h2 className="text-lg font-semibold uppercase tracking-[0.22em] text-orange-500">
            {title}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.name} className="panel-card">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold uppercase tracking-[0.08em] text-foreground">
                  {item.name}
                </h3>
                {item.hot ? (
                  <span className="shrink-0 text-lg leading-none text-ember" aria-label="Popular item">
                    🔥
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-base text-gray-300">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MenuPage() {
  return (
    <div className="bg-black px-5 py-20 sm:px-8">
      <div className="container-shell">
        <section className="section-md pt-12 text-center">
          <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.42em] text-gray-500">
            Burn The House Down
          </p>
          <h1 className="text-4xl font-bold uppercase tracking-[0.06em] text-foreground md:text-5xl">
            The Menu
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Smoked low. Served hot. No shortcuts.
          </p>
          </div>
        </section>

        {categories.map((category) => (
          <MenuCategorySection key={category.title} {...category} />
        ))}

        <section className="section-lg">
          <div className="mx-auto max-w-5xl rounded-xl border border-orange-500/30 bg-[linear-gradient(180deg,rgba(255,107,26,0.08),rgba(255,107,26,0.02))] px-6 py-16 text-center shadow-fire sm:px-10">
            <p className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
              Come early. We will sell out.
            </p>

            <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-4 md:max-w-xl md:flex-row md:justify-center">
              <Link
                href="/calendar"
                className="btn-primary"
              >
                Find the Truck
              </Link>
              <a
                href="tel:7062502565"
                className="btn-secondary"
              >
                Call to Preorder
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
