"use client";

import { FormEvent, useState } from "react";

type QuickItem = {
  name: string;
  description: string;
};

const quickMenu: QuickItem[] = [
  {
    name: "Brisket 🔥",
    description: "Sliced thick, smoked low, loaded with bark",
  },
  {
    name: "Ribs",
    description: "Sticky, glazed, and fired hard",
  },
  {
    name: "Pulled Pork",
    description: "Slow-cooked, shredded, and sauced right",
  },
  {
    name: "Monster Sandwich 🔥",
    description: "Brisket, sausage, and pork stacked high",
  },
  {
    name: "Smokehouse Stack 🔥",
    description: "Mac and cheese carrying a pile of pulled pork",
  },
  {
    name: "Mac & Cheese",
    description: "Ooey, gooey, and built for heavy plates",
  },
];

export default function PreorderPage() {
  const [confirmation, setConfirmation] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setConfirmation("Thanks! Please call or text to confirm your order.");
    event.currentTarget.reset();
  }

  return (
    <div className="bg-black px-5 py-20 sm:px-8">
      <div className="container-shell">
        <section className="section-md pt-12 text-center">
          <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.42em] text-gray-500">
            Burn The House Down
          </p>
          <h1 className="text-4xl font-bold uppercase tracking-[0.06em] text-foreground md:text-5xl">
            Preorder Your Plate
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Skip the line. Lock in your food before we sell out.
          </p>
          </div>
        </section>

        <section className="section-lg">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4 md:grid-cols-2">
              <a
                href="tel:7062502565"
                className="btn-primary flex min-h-28 items-center justify-center text-lg md:text-xl"
              >
                📞 Call to Order
              </a>
              <a
                href="sms:7062502565"
                className="btn-primary flex min-h-28 items-center justify-center text-lg md:text-xl"
              >
                💬 Text Your Order
              </a>
            </div>
          </div>
        </section>

        <section className="section-md">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-ember/80 to-transparent" />
            <h2 className="text-lg font-semibold uppercase tracking-[0.22em] text-orange-500">
              How It Works
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Call or text your order",
              "Tell us your pickup time",
              "Pull up and grab your food hot",
            ].map((step, index) => (
              <article
                key={step}
                className="panel-card"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">
                  Step {index + 1}
                </p>
                <p className="mt-4 text-xl font-bold uppercase tracking-[0.08em] text-foreground">
                  {step}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-md">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-ember/80 to-transparent" />
            <h2 className="text-lg font-semibold uppercase tracking-[0.22em] text-orange-500">
              Quick Menu Reference
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quickMenu.map((item) => (
              <article key={item.name} className="panel-card">
                <h3 className="text-xl font-bold uppercase tracking-[0.08em] text-foreground">
                  {item.name}
                </h3>
                <p className="mt-3 text-base text-gray-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-lg">
          <div className="mx-auto max-w-5xl rounded-xl border border-line bg-[#0f0f0f] p-6 sm:p-10">
            <div className="space-y-4 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-gray-500">
                Request Pickup
              </p>
              <h2 className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
                Quick Preorder Form
              </h2>
            </div>

            <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-gray-500">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-4 text-base text-foreground outline-none transition placeholder:text-gray-500 focus:border-orange-500"
                    placeholder="Your name"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-gray-500">
                    Phone
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-4 text-base text-foreground outline-none transition placeholder:text-gray-500 focus:border-orange-500"
                    placeholder="706-250-2565"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm text-gray-500">
                  Order Details
                </span>
                <textarea
                  name="orderDetails"
                  required
                  rows={5}
                  className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-4 text-base text-foreground outline-none transition placeholder:text-gray-500 focus:border-orange-500"
                  placeholder="Tell us what you want."
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-gray-500">
                  Pickup Time
                </span>
                <input
                  type="text"
                  name="pickupTime"
                  required
                  className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-4 text-base text-foreground outline-none transition placeholder:text-gray-500 focus:border-orange-500"
                  placeholder="Example: 11:30 AM"
                />
              </label>

              <button
                type="submit"
                className="btn-primary"
              >
                Submit Request
              </button>

              {confirmation ? (
                <p className="text-center text-base text-gray-300">
                  {confirmation}
                </p>
              ) : null}
            </form>
          </div>
        </section>

        <section className="section-lg">
          <div className="mx-auto max-w-5xl rounded-xl border border-orange-500/30 bg-[linear-gradient(180deg,rgba(255,107,26,0.08),rgba(255,107,26,0.02))] px-6 py-16 text-center shadow-fire sm:px-10">
            <p className="text-4xl font-bold uppercase tracking-[0.08em] text-foreground md:text-5xl">
              We sell out fast. Preorder early.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
