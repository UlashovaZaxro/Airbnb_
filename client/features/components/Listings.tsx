const cards = [
    {
        title: "The Metropolitan Manor",
        price: 2200,
        img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Loft Life",
        price: 2700,
        img: "https://images.unsplash.com/photo-1572120360610-d971b9b6392d?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Contemporary Chambers",
        price: 1800,
        img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Urban Haven",
        price: 1600,
        img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Industrial Residence",
        price: 1500,
        img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Modern Loft",
        price: 1500,
        img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Highrise Hideaway",
        price: 1400,
        img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Velvet Vista",
        price: 1900,
        img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "The Iris Indigo",
        price: 1750,
        img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    },
    ];

    export default function Listings() {
    return (
        <section className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
            <h2 className="text-lg font-semibold text-slate-900">Listings</h2>
            <p className="text-sm text-slate-500">Find your next place to stay</p>
            </div>

            <div className="flex items-center gap-2">
            <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
                Sort: Price ↑
            </button>
            <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
                Grid
            </button>
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {cards.map((c) => (
            <article
                key={c.title}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition"
            >
                <div className="relative aspect-[16/10] bg-slate-100">
                <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
                    Featured
                </div>
                </div>

                <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {c.title}
                    </h3>
                    <span className="text-sm font-bold text-slate-900">
                    ${c.price}
                    </span>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                    3 beds
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                    2 baths
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                    WiFi
                    </span>
                </div>

                <button
                    type="button"
                    className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                    View Details
                </button>
                </div>
            </article>
            ))}
        </div>
        </section>
    );
}
