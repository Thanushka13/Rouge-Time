import { useCallback, useEffect, useMemo, useState } from 'react';
import { Home, Search, ShoppingBag, Store, User } from 'lucide-react';
import type { Watch } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { CartProvider, useCart } from '@/context/CartContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import HomeScreen from '@/screens/HomeScreen';
import CatalogScreen from '@/screens/CatalogScreen';
import WatchDetailScreen from '@/screens/WatchDetailScreen';
import CartScreen from '@/screens/CartScreen';
import ConfirmationScreen from '@/screens/ConfirmationScreen';
import AuthScreen from '@/screens/AuthScreen';
import AccountScreen from '@/screens/AccountScreen';

type Screen =
  | 'home'
  | 'catalog'
  | 'detail'
  | 'cart'
  | 'confirmation'
  | 'auth'
  | 'account';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 font-serif text-sm font-bold text-white">
        R
      </span>
      <span className="text-lg font-semibold tracking-tight text-neutral-950">
        Rouge<span className="text-red-600">Time</span>
      </span>
    </div>
  );
}

function StoreApp() {
  const { count } = useCart();
  const { session, loading: authLoading } = useAuth();
  const [watches, setWatches] = useState<Watch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>('home');
  const [category, setCategory] = useState('all');
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error: fetchError } = await supabase
        .from('watches')
        .select('*')
        .eq('is_active', true)
        .order('sort_order');
      if (cancelled) return;
      if (fetchError) {
        setError('Could not load the collection. Please try again.');
        setLoading(false);
        return;
      }
      setWatches(
        (data ?? []).map((row) => ({
          ...row,
          gallery_urls: Array.isArray(row.gallery_urls) ? row.gallery_urls : [],
        })),
      );
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // After signing in from the auth screen, land on the account screen.
  useEffect(() => {
    if (session && screen === 'auth') {
      setScreen('account');
    }
  }, [session, screen]);

  // If the session ends (sign out), leave the account screen.
  useEffect(() => {
    if (!authLoading && !session && screen === 'account') {
      setScreen('home');
    }
  }, [authLoading, session, screen]);

  const openWatch = useCallback((watch: Watch) => {
    setSelectedWatch(watch);
    setScreen('detail');
    window.scrollTo(0, 0);
  }, []);

  const browseAll = useCallback((cat?: string) => {
    if (cat) setCategory(cat);
    else setCategory('all');
    setScreen('catalog');
    window.scrollTo(0, 0);
  }, []);

  const goHome = useCallback(() => {
    setScreen('home');
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback((next: Screen) => {
    setScreen(next);
    window.scrollTo(0, 0);
  }, []);

  const related = useMemo(() => {
    if (!selectedWatch) return [];
    return watches
      .filter((w) => w.id !== selectedWatch.id && w.category === selectedWatch.category)
      .slice(0, 6);
  }, [watches, selectedWatch]);

  const tabs = [
    { key: 'home' as const, label: 'Home', icon: Home },
    { key: 'catalog' as const, label: 'Shop', icon: Search },
    { key: 'cart' as const, label: 'Bag', icon: ShoppingBag },
    {
      key: 'account' as const,
      label: session ? 'Account' : 'Sign in',
      icon: User,
    },
  ];

  const showHeader = screen !== 'detail' && screen !== 'confirmation' && screen !== 'auth';
  const showTabBar = screen === 'home' || screen === 'catalog' || screen === 'cart';
  const activeTab = screen === 'account' || screen === 'auth' ? 'account' : screen;

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-200 sm:py-8">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-neutral-50 shadow-2xl sm:h-[860px] sm:max-h-[92vh] sm:w-[420px] sm:rounded-[2.5rem] sm:border-[10px] sm:border-neutral-950">
        {/* Header */}
        {showHeader && (
          <header className="flex items-center justify-between bg-neutral-50 px-5 pb-3 pt-5">
            <button onClick={goHome} className="transition-transform active:scale-95">
              <Logo />
            </button>
            <button
              onClick={() => navigate(session ? 'account' : 'auth')}
              aria-label={session ? 'My account' : 'Sign in'}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                activeTab === 'account'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-neutral-950 shadow-sm ring-1 ring-neutral-200'
              }`}
            >
              <User size={16} />
            </button>
          </header>
        )}

        {/* Screens */}
        <main className="flex-1 overflow-y-auto">
          {screen === 'home' && (
            <HomeScreen
              watches={watches}
              loading={loading}
              error={error}
              onOpenWatch={openWatch}
              onBrowseAll={browseAll}
            />
          )}
          {screen === 'catalog' && (
            <CatalogScreen
              watches={watches}
              loading={loading}
              error={error}
              category={category}
              onCategoryChange={setCategory}
              onOpenWatch={openWatch}
            />
          )}
          {screen === 'detail' && selectedWatch && (
            <WatchDetailScreen
              watch={selectedWatch}
              related={related}
              onBack={() => navigate('catalog')}
              onOpenWatch={openWatch}
              onGoToCart={() => navigate('cart')}
            />
          )}
          {screen === 'cart' && (
            <CartScreen
              onBack={goHome}
              onOrderPlaced={(id) => {
                setOrderId(id);
                navigate('confirmation');
              }}
              onSignIn={() => navigate('auth')}
            />
          )}
          {screen === 'confirmation' && <ConfirmationScreen orderId={orderId} onContinue={goHome} />}
          {screen === 'auth' && <AuthScreen onBack={goHome} />}
          {screen === 'account' && session && (
            <AccountScreen session={session} onBack={goHome} />
          )}
        </main>

        {/* Tab bar */}
        {showTabBar && (
          <nav className="grid grid-cols-4 border-t border-neutral-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => navigate(key === 'account' && !session ? 'auth' : key)}
                className="relative flex flex-col items-center gap-1 py-3"
              >
                <Icon
                  size={21}
                  className={activeTab === key ? 'text-red-600' : 'text-neutral-400'}
                  strokeWidth={activeTab === key ? 2.4 : 2}
                />
                <span
                  className={`text-[10px] font-medium ${
                    activeTab === key ? 'text-red-600' : 'text-neutral-400'
                  }`}
                >
                  {label}
                </span>
                {key === 'cart' && count > 0 && (
                  <span className="absolute right-1/2 top-1.5 flex h-4 min-w-4 translate-x-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-bold text-white">
                    {count}
                  </span>
                )}
                {activeTab === key && (
                  <span className="absolute -top-px h-0.5 w-10 rounded-full bg-red-600" />
                )}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <StoreApp />
      </CartProvider>
    </AuthProvider>
  );
}
