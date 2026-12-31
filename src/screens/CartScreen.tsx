import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Loader2, Lock, LogIn, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

interface CartScreenProps {
  onBack: () => void;
  onOrderPlaced: (orderId: string) => void;
  onSignIn: () => void;
}

interface SavedAddress {
  full_name: string;
  street: string;
  city: string;
  postal_code: string;
  country: string;
}

export default function CartScreen({ onBack, onOrderPlaced, onSignIn }: CartScreenProps) {
  const { items, subtotal, setQuantity, remove, clear } = useCart();
  const { session } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [prefilled, setPrefilled] = useState(false);

  const total = subtotal;

  // Prefill delivery details from the signed-in user's default address.
  useEffect(() => {
    if (!session || prefilled || items.length === 0) return;
    setPrefilled(true);
    (async () => {
      const { data } = await supabase
        .from('addresses')
        .select('full_name, street, city, postal_code, country')
        .order('is_default', { ascending: false })
        .limit(1)
        .maybeSingle();
      const saved = data as SavedAddress | null;
      if (saved) {
        setName((n) => n || saved.full_name || '');
        setEmail((e) => e || session.user.email || '');
        setAddress((a) =>
          a || `${saved.street}, ${saved.city} ${saved.postal_code}, ${saved.country}`,
        );
      } else {
        setEmail((e) => e || session.user.email || '');
        const metaName = session.user.user_metadata?.full_name as string | undefined;
        if (metaName) setName((n) => n || metaName);
      }
    })();
  }, [session, prefilled, items.length]);

  const placeOrder = async () => {
    setFormError(null);
    if (!name.trim() || !email.trim() || !address.trim()) {
      setFormError('Please fill in your name, email, and delivery address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('orders')
      .insert({
        customer_name: name.trim(),
        email: email.trim(),
        address: address.trim(),
        items: items.map((item) => ({
          watch_id: item.watch.id,
          name: item.watch.name,
          price: item.watch.price,
          quantity: item.quantity,
        })),
        total,
      })
      .select('id')
      .maybeSingle();

    if (error || !data) {
      setFormError('We could not place your order. Please try again in a moment.');
      setSubmitting(false);
      return;
    }

    clear();
    setSubmitting(false);
    onOrderPlaced(data.id);
  };

  return (
    <div className="pb-10">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-neutral-100 bg-white/95 px-5 pb-3 pt-5 backdrop-blur">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-950 transition-transform active:scale-90"
        >
          <ArrowLeft size={17} />
        </button>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-950">Your bag</h1>
      </header>

      {items.length === 0 ? (
        <div className="flex flex-col items-center px-8 pt-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
            <ShoppingBag size={26} />
          </div>
          <p className="mt-4 text-base font-semibold text-neutral-950">Your bag is empty</p>
          <p className="mt-1 text-sm text-neutral-500">
            Browse the collection and find the timepiece that belongs on your wrist.
          </p>
          <button
            onClick={onBack}
            className="mt-6 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Continue shopping
          </button>
        </div>
      ) : (
        <div className="px-5">
          {/* Items */}
          <div className="mt-5 space-y-4">
            {items.map(({ watch, quantity }) => (
              <div
                key={watch.id}
                className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-3"
              >
                <img
                  src={watch.image_url}
                  alt={watch.name}
                  className="h-24 w-20 shrink-0 rounded-xl bg-neutral-100 object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-neutral-950">{watch.name}</p>
                      <p className="truncate text-xs text-neutral-500">{watch.brand_line}</p>
                    </div>
                    <button
                      onClick={() => remove(watch.id)}
                      aria-label={`Remove ${watch.name}`}
                      className="shrink-0 rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-full border border-neutral-200">
                      <button
                        onClick={() => setQuantity(watch.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 active:bg-neutral-100"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold text-neutral-950">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(watch.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 active:bg-neutral-100"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-neutral-950">
                      {formatPrice(watch.price * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 rounded-2xl bg-neutral-950 p-5 text-sm">
            <div className="flex justify-between text-neutral-300">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between text-neutral-300">
              <span>Insured shipping</span>
              <span className="font-medium text-red-400">Free</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-neutral-800 pt-3 text-base font-semibold text-white">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {/* Sign-in nudge for guests */}
          {!session && (
            <button
              onClick={onSignIn}
              className="mt-5 flex w-full items-center justify-between rounded-2xl border border-red-200 bg-red-50 p-4 text-left"
            >
              <span>
                <span className="block text-sm font-semibold text-neutral-950">
                  Have an account? Sign in
                </span>
                <span className="block text-xs text-neutral-600">
                  Use your saved address and keep this order in your history
                </span>
              </span>
              <LogIn size={17} className="shrink-0 text-red-600" />
            </button>
          )}

          {/* Checkout form */}
          <div className="mt-6 space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Delivery details
            </h2>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              type="email"
              autoComplete="email"
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
            />
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Delivery address"
              rows={2}
              autoComplete="street-address"
              className="w-full resize-none rounded-2xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
            />
          </div>

          {formError && (
            <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</p>
          )}

          <button
            onClick={placeOrder}
            disabled={submitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-red-600 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Placing order…
              </>
            ) : (
              <>
                <Lock size={15} /> Place order — {formatPrice(total)}
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-neutral-400">
            Secure checkout · 30-day returns · 5-year warranty
          </p>
        </div>
      )}
    </div>
  );
}
