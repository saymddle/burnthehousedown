export function Footer() {
  return (
    <footer className="border-t border-line bg-black/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember">
            Burn The House Down
          </p>
          <a
            href="tel:7062502565"
            className="block text-2xl font-black text-foreground transition hover:text-ember"
          >
            706-250-2565
          </a>
          <p className="max-w-md text-sm leading-7 text-smoke">
            Follow the smoke. If you smell it, you close.
          </p>
        </div>

        <div className="space-y-3 text-left md:text-right">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-smoke">
            Social
          </p>
          <p className="text-sm text-smoke">Instagram placeholder</p>
          <p className="text-sm text-smoke">Facebook placeholder</p>
        </div>
      </div>
    </footer>
  );
}
