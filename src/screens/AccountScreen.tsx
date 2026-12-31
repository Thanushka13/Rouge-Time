import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  LogOut,
  MapPin,
  Package,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { formatPrice } from '@/lib/format';
import { useAuth } from '@/context/AuthContext';

interface Address {
  id: string;
  full_name: string;
  phone: string | null;
  street: string;
  city: string;
  postal_code: string;
  country: string;
  is_default: boolean;
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  created_at: string;
}

interface AccountScreenProps {
  session: Session;
  onBack: () => void;
}

type Panel = 'main' | 'orders' | 'addresses' | 'add-address';

export default function AccountScreen({ session, onBack }: AccountScreenProps) {
  const { signOut } = useAuth();
  const [panel, setPanel] = useState<Panel>('main');
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [addresses, setAddresses] = useState<Address[] | null>(null);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [addressesError, setAddressesError] = useState<string | null>(null);

  const displayName =
    (session.user.user_metadata?.full_name as string | undefined) ?? 'there';

  const loadOrders = useCallback(async () => {
    setOrdersError(null);
    const { data, error } = await supabase
      .from('orders')
      .select('id, items, total, created_at')
      .order('created_at', { ascending: false });
    if (error) {
      setOrdersError('Could not load your orders. Please try again.');
      setOrders([]);
      return;
    }
    setOrders(
      (data ?? []).map((row) => ({
        id: row.id,
        total: Number(row.total),
        created_at: row.created_at,
        items: Array.isArray(row.items) ? (row.items as OrderItem[]) : [],
      })),
    );
  }, []);

  const loadAddresses = useCallback(async () => {
    setAddressesError(null);
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .order('is_default', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) {
      setAddressesError('Could not load your addresses. Please try again.');
      setAddresses([]);
      return;
    }
    setAddresses(data ?? []);
  }, []);

  useEffect(() => {
    if (panel === 'orders') void loadOrders();
    if (panel === 'addresses') void loadAddresses();
  }, [panel, loadOrders, loadAddresses]);

  const removeAddress = async (id: string) => {
    setAddresses((prev) => prev?.filter((a) => a.id !== id) ?? null);
    await supabase.from('addresses').delete().eq('id', id);
  };

  return (
    <div className="pb-10">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-neutral-100 bg-white/95 px-5 pb-3 pt-5 backdrop-blur">
        <button
          onClick={() => (panel === 'main' ? onBack() : setPanel('main'))}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-950 transition-transform active:scale-90"
        >
          <ArrowLeft size={17} />
        </button>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-950">
          {panel === 'main' && 'My account'}
          {panel === 'orders' && 'My orders'}
          {panel === 'addresses' && 'My addresses'}
          {panel === 'add-address' && 'New address'}
        </h1>
      </header>

      {panel === 'main' && (
        <div className="px-5">
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-xl font-semibold text-white">
              {displayName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-neutral-950">
                {displayName !== 'there' ? displayName : session.user.email}
              </p>
              <p className="truncate text-sm text-neutral-500">{session.user.email}</p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => setPanel('orders')}
              className="flex w-full items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4 text-left transition-colors hover:border-neutral-400"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <Package size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-neutral-950">Order history</span>
                  <span className="block text-xs text-neutral-500">
                    Track past purchases
                  </span>
                </span>
              </span>
              <ChevronRight size={17} className="text-neutral-400" />
            </button>

            <button
              onClick={() => setPanel('addresses')}
              className="flex w-full items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4 text-left transition-colors hover:border-neutral-400"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-neutral-950">
                    Saved addresses
                  </span>
                  <span className="block text-xs text-neutral-500">
                    Faster checkout every time
                  </span>
                </span>
              </span>
              <ChevronRight size={17} className="text-neutral-400" />
            </button>
          </div>

          <button
            onClick={() => void signOut()}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 py-3.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-red-600 hover:text-red-700"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      )}

      {panel === 'orders' && (
        <div className="px-5">
          {orders === null ? (
            <div className="mt-6 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-200" />
              ))}
            </div>
          ) : ordersError ? (
            <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{ordersError}</p>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center pt-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                <Package size={24} />
              </div>
              <p className="mt-4 text-sm font-semibold text-neutral-950">No orders yet</p>
              <p className="mt-1 text-sm text-neutral-500">
                When you place an order it will show up here.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-neutral-950">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {new Date(order.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1">
                    {order.items.map((item, i) => (
                      <p key={i} className="text-sm text-neutral-600">
                        {item.quantity} × {item.name}
                      </p>
                    ))}
                  </div>
                  <p className="mt-2 border-t border-neutral-100 pt-2 text-sm font-semibold text-neutral-950">
                    {formatPrice(order.total)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {panel === 'addresses' && (
        <div className="px-5">
          {addresses === null ? (
            <div className="mt-6 space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-200" />
              ))}
            </div>
          ) : addressesError ? (
            <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {addressesError}
            </p>
          ) : addresses.length === 0 ? (
            <div className="flex flex-col items-center pt-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                <MapPin size={24} />
              </div>
              <p className="mt-4 text-sm font-semibold text-neutral-950">No saved addresses</p>
              <p className="mt-1 text-sm text-neutral-500">
                Save an address to breeze through checkout.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-neutral-950">
                        {address.full_name}
                      </p>
                      {address.is_default && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700">
                          <Star size={9} fill="currentColor" /> Default
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                      {address.street}, {address.city} {address.postal_code}, {address.country}
                    </p>
                  </div>
                  <button
                    onClick={() => void removeAddress(address.id)}
                    aria-label={`Delete address for ${address.full_name}`}
                    className="shrink-0 rounded-full p-2 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => setPanel('add-address')}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-sm font-semibold text-white"
          >
            <Plus size={16} /> Add new address
          </button>
        </div>
      )}

      {panel === 'add-address' && (
        <AddAddressForm
          onDone={() => setPanel('addresses')}
          setDefault={addresses !== null && addresses.length === 0}
        />
      )}
    </div>
  );
}

function AddAddressForm({ onDone, setDefault }: { onDone: () => void; setDefault: boolean }) {
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    street: '',
    city: '',
    postal_code: '',
    country: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = async () => {
    setError(null);
    if (!form.full_name.trim() || !form.street.trim() || !form.city.trim() || !form.postal_code.trim() || !form.country.trim()) {
      setError('Please fill in every field except phone.');
      return;
    }
    setBusy(true);
    const { error: insertError } = await supabase.from('addresses').insert({
      full_name: form.full_name.trim(),
      phone: form.phone.trim() || null,
      street: form.street.trim(),
      city: form.city.trim(),
      postal_code: form.postal_code.trim(),
      country: form.country.trim(),
      is_default: setDefault,
    });
    setBusy(false);
    if (insertError) {
      setError('We could not save this address. Please try again.');
      return;
    }
    onDone();
  };

  const fields: { key: keyof typeof form; placeholder: string; type?: string }[] = [
    { key: 'full_name', placeholder: 'Full name', type: 'text' },
    { key: 'street', placeholder: 'Street address', type: 'text' },
    { key: 'city', placeholder: 'City', type: 'text' },
    { key: 'postal_code', placeholder: 'Postal code', type: 'text' },
    { key: 'country', placeholder: 'Country', type: 'text' },
    { key: 'phone', placeholder: 'Phone (optional)', type: 'tel' },
  ];

  return (
    <div className="px-5">
      <div className="mt-6 space-y-3">
        {fields.map(({ key, placeholder, type }) => (
          <input
            key={key}
            value={form[key]}
            onChange={set(key)}
            placeholder={placeholder}
            type={type ?? 'text'}
            autoComplete="off"
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
          />
        ))}
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button
        onClick={submit}
        disabled={busy}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-red-600 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
      >
        <Check size={16} /> Save address
      </button>
    </div>
  );
}
