type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-5 py-16 sm:px-8">
      <div className="text-center">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.45em] text-ember">
          Burn The House Down
        </p>
        <h1 className="text-5xl font-black uppercase tracking-[0.08em] text-foreground sm:text-6xl md:text-7xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
