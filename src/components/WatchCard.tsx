import { ArrowRight, Star } from 'lucide-react';
import type { Watch } from '@/lib/types';
import { formatPrice } from '@/lib/format';

interface WatchCardProps {
  watch: Watch;
  onOpen: (watch: Watch) => void;
}

export default function WatchCard({ watch, onOpen }: WatchCardProps) {
  const discounted = watch.compare_at_price != null && watch.compare_at_price > watch.price;

  return (
    <button
      onClick={() => onOpen(watch)}
      className="group text-left transition-transform active:scale-[0.98]"
    >
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
        <img
          src={watch.image_url}
          alt={watch.name}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {watch.badge && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
            {watch.badge}
          </span>
        )}
        {discounted && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-neutral-950/85 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
            -{Math.round((1 - watch.price / (watch.compare_at_price as number)) * 100)}%
          </span>
        )}
        <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-950 opacity-0 shadow-md backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
          <ArrowRight size={15} />
        </span>
      </div>

      <div className="mt-2.5">
        <p className="truncate text-sm font-semibold text-neutral-950">{watch.name}</p>
        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
          <Star size={11} className="text-red-600" fill="currentColor" />
          {watch.rating.toFixed(1)}
          <span className="text-neutral-300">·</span>
          <span className="truncate">{watch.brand_line}</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="text-sm font-semibold text-neutral-950">{formatPrice(watch.price)}</span>
          {discounted && (
            <span className="text-xs text-neutral-400 line-through">
              {formatPrice(watch.compare_at_price as number)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
