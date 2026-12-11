import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, Plus, Crown, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const { wishlist, setWishlistOpen } = useListings();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-200 dark:border-blue-500/25 bg-white/95 dark:bg-[#0B1221]/95 backdrop-blur-xl px-2 py-1.5 md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-extrabold transition-colors ${
            pathname === '/'
              ? 'text-blue-600 dark:text-amber-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        {/* Saved Wishlist */}
        <button
          type="button"
          onClick={() => setWishlistOpen(true)}
          className="relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-extrabold text-slate-500 dark:text-slate-400 hover:text-rose-500 cursor-pointer"
        >
          <Heart className="h-5 w-5" />
          {wishlist.length > 0 && (
            <span className="absolute right-2 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
              {wishlist.length}
            </span>
          )}
          <span>Saved</span>
        </button>

        {/* Center Raised + Sell Button */}
        <Link
          to={user ? '/post-ad' : '/login'}
          state={!user ? { from: '/post-ad' } : undefined}
          className="-mt-6 flex flex-col items-center"
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-full border-2 border-amber-400 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/40">
            <Plus className="h-6 w-6 stroke-[2.8]" />
          </div>
          <span className="mt-1 text-[10px] font-extrabold text-amber-500">Sell</span>
        </Link>

        {/* Pro Plans */}
        <Link
          to="/membership"
          className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-extrabold transition-colors ${
            pathname === '/membership'
              ? 'text-amber-500'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Crown className="h-5 w-5" />
          <span>Pro</span>
        </Link>

        {/* Profile / Dashboard */}
        <Link
          to={user ? '/dashboard' : '/login'}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-extrabold transition-colors ${
            pathname === '/dashboard' || pathname === '/login'
              ? 'text-blue-600 dark:text-amber-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <User className="h-5 w-5" />
          <span>{user ? 'Profile' : 'Login'}</span>
        </Link>
      </div>
    </nav>
  );
}
