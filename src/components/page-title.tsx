export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="grid gap-x-10 pt-10 pb-12 md:grid-cols-[4fr_8fr] md:pt-20 md:pb-20">
      <h1 className="font-serif text-[2.25rem] leading-none tracking-[-0.025em] md:text-[3rem]">{title}.</h1>
      <p className="mt-4 max-w-[27em] font-serif text-[1.375rem] leading-snug tracking-[-0.01em] md:mt-1 md:text-[1.75rem]">{children}</p>
    </header>
  );
}
