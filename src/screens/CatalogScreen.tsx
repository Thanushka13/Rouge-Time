import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { Watch } from '@/lib/types';
import WatchCard from '@/components/WatchCard';

interface CatalogScreenProps {
  watches: Watch[];
  loading: boolean;
  error: string | null;
  category: string;
  onCategoryChange: (category: string) => void;
  onOpenWatch: (watch: Watch) => void;
}

const categories = [
  { key: 'all', label: 'All' },
  { key: 'chronograph', label: 'Chronograph' },
  { key: 'dress', label: 'Dress' },
  { key: 'diver', label: 'Diver' },
  { key: 'minimalist', label: 'Minimalist' },
  { key: 'smart', label: 'Smart' },
];

const sorts = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'rating', label: 'Top rated' },
];

export default function CatalogScreen({
  watches,
  loading,
  error,
  category,
  onCategoryChange,
  onOpenWatch,
}: CatalogScreenProps) {
  const [sort, setSort] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const visible = useMemo(() => {
    let list = category === 'all' ? watches : watches.filter((w) => w.category === category);
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => a.sort_order - b.sort_order);
    }
    return list;
  }, [watches, category, sort]);

  return (
    <div className="pb-6">
      <header className="sticky top-0 z-10 border-b border-neutral-100 bg-white/95 px-5 pb-3 pt-5 backdrop-blur">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">Collection</h1>
        <p className="mt-0.5 text-sm text-neutral-500">
          {loading ? 'Loading…' : `${visible.length} timepiece${visible.length === 1 ? '' : 's'}`}
        </p>
      </header>

      {/* Category pills */}
      <div className="mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => onCategoryChange(cat.key)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === cat.key
                ? 'bg-neutral-950 text-white'
                : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Sort row */}
      <div className="mt-3 flex items-center justify-between px-5">
        <span className="text-xs text-neutral-500">Sort by</span>
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-800"
        >
          <SlidersHorizontal size={13} /> {sorts.find((s) => s.key === sort)?.label}
        </button>
      </div>

      {showFilters && (
        <div className="mx-5 mt-3 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
          {sorts.map((s) => (
            <button
              key={s.key}
              onClick={() => {
                setSort(s.key);
                setShowFilters(false);
              }}
              className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm ${
                sort === s.key
                  ? 'bg-red-50 font-semibold text-red-700'
                  : 'text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="mt-5 px-5">
        {error ? (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : loading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-[3/4] animate-pulse rounded-2xl bg-neutral-200" />
                <div className="h-3.5 w-3/4 animate-pulse rounded bg-neutral-200" />
                <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-neutral-950">Nothing here yet</p>
            <p className="mt-1 text-sm text-neutral-500">
              Try another style — we add new pieces regularly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {visible.map((watch) => (
              <WatchCard key={watch.id} watch={watch} onOpen={onOpenWatch} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
