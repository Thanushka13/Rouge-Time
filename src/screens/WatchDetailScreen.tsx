import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Droplets,
  Minus,
  Plus,
  Ruler,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import type { Watch } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/context/CartContext';

interface WatchDetailScreenProps {
  watch: Watch;
  related: Watch[];
  onBack: () => void;
  onOpenWatch: (watch: Watch) => void;
  onGoToCart: () => void;
}

export default function WatchDetailScreen({
  watch,
  related,
  onBack,
  onOpenWatch,
  onGoToCart,
}: WatchDetailScreenProps) {
  const { add } = useCart();
  const [gallery, setGallery] = useState<string[]>([watch.image_url, ...watch.gallery_urls]);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const discounted = watch.compare_at_price != null && watch.compare_at_price > watch.price;

  const handleAdd = () => {
    add(watch, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const specs = [
    { icon: Settings2, label: 'Movement', value: watch.movement },
    { icon: ShieldCheck, label: 'Case', value: watch.case_material },
    { icon: Ruler, label: 'Case size', value: `${watch.case_size_mm} mm` },
    { icon: Droplets, label: 'Water resistance', value: watch.water_resistance },
  ];

  return (
    <div className="pb-28">
      {/* Gallery */}
      <div className="relative">
        <img
          src={gallery[activeImage]}
          alt={watch.name}
          className="h-[420px] w-full bg-neutral-100 object-cover"
        />
        <button
          onClick={onBack}
          aria-label="Go back"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-md backdrop-blur transition-transform active:scale-90"
        >
          <ArrowLeft size={18} />
        </button>
        {watch.badge && (
          <span className="absolute right-4 top-5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-md">
            {watch.badge}
          </span>
        )}
        {gallery.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-neutral-950/60 px-3 py-2 backdrop-blur">
            {gallery.map((url, i) => (
              <button
                key={url}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={`h-10 w-10 overflow-hidden rounded-full border-2 transition-all ${
                  i === activeImage ? 'border-red-500' : 'border-transparent opacity-60'
                }`}
              >
                <img src={url} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="px-5 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-700">
          {watch.brand_line}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">{watch.name}</h1>

        <div className="mt-2 flex items-center gap-2 text-sm">
          <span className="flex gap-0.5 text-red-600">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < Math.round(watch.rating) ? 'currentColor' : 'none'}
                className={i < Math.round(watch.rating) ? '' : 'text-neutral-300'}
              />
            ))}
          </span>
          <span className="font-medium text-neutral-950">{watch.rating.toFixed(1)}</span>
          <span className="text-neutral-400">({watch.review_count} reviews)</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2.5">
          <span className="text-2xl font-semibold text-neutral-950">{formatPrice(watch.price)}</span>
          {discounted && (
            <>
              <span className="text-base text-neutral-400 line-through">
                {formatPrice(watch.compare_at_price as number)}
              </span>
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700">
                Save {formatPrice((watch.compare_at_price as number) - watch.price)}
              </span>
            </>
          )}
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">{watch.description}</p>

        {/* Quantity + Add to cart */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center rounded-full border border-neutral-300">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-700 active:bg-neutral-100"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-neutral-950">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
              className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-700 active:bg-neutral-100"
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            onClick={handleAdd}
            className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white transition-colors ${
              added ? 'bg-green-600' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            <ShoppingBag size={17} />
            {added ? 'Added to bag' : 'Add to bag'}
          </button>
        </div>
        {added && (
          <button
            onClick={onGoToCart}
            className="mt-3 flex w-full items-center justify-center gap-1 rounded-full border border-neutral-950 py-2.5 text-sm font-semibold text-neutral-950"
          >
            Go to bag <ChevronRight size={15} />
          </button>
        )}

        {/* Specifications */}
        <section className="mt-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Specifications
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-neutral-200 bg-white p-4">
                <Icon size={18} className="text-red-600" />
                <p className="mt-2.5 text-[11px] uppercase tracking-wide text-neutral-400">{label}</p>
                <p className="mt-0.5 text-sm font-semibold text-neutral-950">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-neutral-950 p-4">
            <Truck size={18} className="shrink-0 text-red-400" />
            <p className="text-xs leading-relaxed text-neutral-300">
              Complimentary insured shipping. Arrives in a signature presentation box with a{' '}
              {watch.strap.toLowerCase()} strap fitted and a 5-year international warranty.
            </p>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-9">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              You may also like
            </h2>
            <div className="mt-4 flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {related.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onOpenWatch(item)}
                  className="w-32 shrink-0 text-left transition-transform active:scale-95"
                >
                  <img
                    src={item.image_url}
                    alt={item.name}
                    loading="lazy"
                    className="aspect-square w-full rounded-2xl bg-neutral-100 object-cover"
                  />
                  <p className="mt-2 truncate text-xs font-semibold text-neutral-950">{item.name}</p>
                  <p className="text-xs text-neutral-500">{formatPrice(item.price)}</p>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
