"use client";

type Card = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

export default function MovingCarousel({ cards }: { cards: Card[] }) {
  return (
    <section className="w-full overflow-hidden">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Stock watchlist</p>
          <p className="mt-1 text-sm text-slate-400">
            Slide only this row to browse the tracked names.
          </p>
        </div>
        <p className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400 md:block">
          Scroll horizontally
        </p>
      </div>

      <div className="overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-5 pr-4">
          {cards.map((card) => (
            <article
              key={card.id}
              className="group relative h-[292px] w-[242px] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 shadow-[0_20px_60px_rgba(2,6,23,0.45)]"
            >
              <div
                className="absolute inset-0 scale-100 bg-cover bg-center transition duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${card.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-slate-950/28 to-slate-950/92" />
              <div className="absolute inset-x-4 inset-y-4 rounded-[1.55rem] border border-white/10 bg-gradient-to-b from-white/[0.03] via-transparent to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/80">Watchlist</p>
                <h3 className="mt-2 max-w-[12rem] text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-200">{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
