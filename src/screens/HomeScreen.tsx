import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import type { Watch } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import WatchCard from '@/components/WatchCard';

interface HomeProps {
  watches: Watch[];
  loading: boolean;
  error: string | null;
  onOpenWatch: (watch: Watch) => void;
  onBrowseAll: (category?: string) => void;
}

const perks = [
  { icon: Truck, title: 'Free insured delivery', detail: 'On every order, worldwide' },
  { icon: ShieldCheck, title: '5-year warranty', detail: 'Every timepiece covered' },
  { icon: RotateCcw, title: '30-day returns', detail: 'No questions asked' },
];

export default function HomeScreen({ watches, loading, error, onOpenWatch, onBrowseAll }: HomeProps) {
  const featured = watches.filter((w) => w.featured);
  const trending = watches.filter((w) => !w.featured).slice(0, 4);
  const [slide, setSlide] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (featured.length <= 1) return;
    timer.current = window.setInterval(() => {
      setSlide((s) => (s + 1) % featured.length);
    }, 4500);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [featured.length]);

  const active = featured[slide];

  return (
    <div className="pb-6">
      {/* Hero carousel */}
      <section className="relative overflow-hidden bg-neutral-950">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-red-600/30 blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-64 w-64 rounded-full bg-red-800/20 blur-3xl" />
        </div>

        {loading ? (
          <div className="h-[480px] animate-pulse bg-neutral-900" />
        ) : active ? (
          <div key={active.id} className="relative animate-fade-up">
            <div className="relative h-[480px]">
              <img
                src={active.image_url}
                alt={active.name}
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/10" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 pb-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                <Sparkles size={12} /> Featured
              </span>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-white">{active.name}</h1>
              <p className="mt-1 text-sm text-neutral-300">{active.brand_line}</p>
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={() => onOpenWatch(active)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-transform active:scale-95"
                >
                  View timepiece <ArrowRight size={16} />
                </button>
                <span className="text-lg font-semibold text-white">{formatPrice(active.price)}</span>
              </div>
            </div>

            <div className="absolute right-5 top-5 flex gap-2">
              <button
                aria-label="Previous featured watch"
                onClick={() => setSlide((slide - 1 + featured.length) % featured.length)}
                className="rounded-full bg-white/10 p-2 text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                aria-label="Next featured watch"
                onClick={() => setSlide((slide + 1) % featured.length)}
                className="rounded-full bg-white/10 p-2 text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {featured.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-red-500' : 'w-1.5 bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-[480px] items-center justify-center px-8 text-center">
            <p className="text-neutral-400">Our collection is being curated. Check back shortly.</p>
          </div>
        )}
      </section>

      {/* Category chips */}
      <section className="px-5 pt-6">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
          Shop by style
        </h2>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { key: 'chronograph', label: 'Chronograph' },
            { key: 'dress', label: 'Dress' },
            { key: 'diver', label: 'Diver' },
            { key: 'minimalist', label: 'Minimalist' },
            { key: 'smart', label: 'Smart' },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => onBrowseAll(cat.key)}
              className="whitespace-nowrap rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-red-600 hover:text-red-700"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mt-8 px-5">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-950">Trending now</h2>
          <button
            onClick={() => onBrowseAll()}
            className="inline-flex items-center gap-1 text-sm font-medium text-red-700"
          >
            See all <ArrowRight size={15} />
          </button>
        </div>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="aspect-[3/4] animate-pulse rounded-2xl bg-neutral-200" />
                    <div className="h-3.5 w-3/4 animate-pulse rounded bg-neutral-200" />
                    <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-200" />
                  </div>
                ))
              : trending.map((watch) => (
                  <WatchCard key={watch.id} watch={watch} onOpen={onOpenWatch} />
                ))}
          </div>
        )}
      </section>

      {/* Perks */}
      <section className="mt-10 px-5">
        <div className="rounded-3xl bg-neutral-950 p-6">
          <div className="space-y-5">
            {perks.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600/20 text-red-400">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs text-neutral-400">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="mt-8 px-5">
        <button
          onClick={() => onBrowseAll('chronograph')}
          className="group relative block w-full overflow-hidden rounded-3xl text-left"
        >
          <img
            src="https://images.pexels.com/photos/4053580/pexels-photo-4053580.jpeg?auto=compress&cs=tinysrgb&h=600&w=900"
            alt="Hand holding a wristwatch"
            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-950/90 via-red-900/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-300">
              Limited edition
            </p>
            <p className="mt-1 max-w-[180px] text-lg font-semibold leading-snug text-white">
              The Sovereign Collection
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-red-200">
              Discover <ArrowRight size={14} />
            </span>
          </div>
        </button>
      </section>

      {/* Ratings strip */}
      <section className="mt-8 px-5">
        <div className="flex flex-col items-center rounded-3xl border border-neutral-200 bg-white px-6 py-5 text-center">
          <div className="flex gap-0.5 text-red-600">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
          </div>
          <p className="mt-2 text-sm font-semibold text-neutral-950">4.8 average from 2,300+ reviews</p>
          <p className="mt-0.5 text-xs text-neutral-500">Trusted by collectors in 40+ countries</p>
        </div>
      </section>
    </div>
  );
}
