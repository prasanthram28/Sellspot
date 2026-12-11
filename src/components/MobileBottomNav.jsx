import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, Plus, MessageCircle, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const { wishlist, setWishlistOpen } = useListings();

  const isHome = pathname === '/';
  const isChats = pathname === '/dashboard';
  const isProfile = pathname === '/login' || pathname === '/membership';

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-[#121B2E]/98 backdrop-blur-xl px-2 pb-2 pt-1.5 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 items-end">
        {/* 1. Home with top blue indicator bar */}
        <Link
          to="/"
          className={`relative flex flex-col items-center gap-1 pt-1 text-[11px] font-semibold transition-colors ${
            isHome ? 'text-[#3B82F6]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isHome && (
            <span className="absolute -top-1.5 h-[3px] w-11 rounded-full bg-[#3B82F6]" />
          )}
          <Home className={`h-5 w-5 ${isHome ? 'fill-[#3B82F6]/20' : ''}`} />
          <span>Home</span>
        </Link>

        {/* 2. Saved */}
        <button
          type="button"
          onClick={() => setWishlistOpen(true)}
          className="relative flex flex-col items-center gap-1 pt-1 text-[11px] font-semibold text-slate-400 hover:text-slate-200 cursor-pointer"
        >
          <Heart className="h-5 w-5" />
          {wishlist.length > 0 && (
            <span className="absolute right-4 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
              {wishlist.length}
            </span>
          )}
          <span>Saved</span>
        </button>

        {/* 3. Center Raised Blue + Gold-Ring Sell Button */}
        <Link
          to={user ? '/post-ad' : '/login'}
          state={!user ? { from: '/post-ad' } : undefined}
          className="-mt-7 flex flex-col items-center"
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-full border-[3px] border-[#FACC15] bg-[#3B82F6] text-[#FACC15] shadow-[0_0_20px_rgba(250,204,21,0.35)]">
            <Plus className="h-6 w-6 stroke-[2.6]" />
          </div>
          <span className="mt-1 text-[11px] font-semibold text-slate-400">Sell</span>
        </Link>

        {/* 4. Chats / Activity */}
        <Link
          to={user ? '/dashboard' : '/login'}
          className={`relative flex flex-col items-center gap-1 pt-1 text-[11px] font-semibold transition-colors ${
            isChats ? 'text-[#3B82F6]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isChats && (
            <span className="absolute -top-1.5 h-[3px] w-11 rounded-full bg-[#3B82F6]" />
          )}
          <MessageCircle className="h-5 w-5" />
          <span>Chats</span>
        </Link>

        {/* 5. Profile */}
        <Link
          to={user ? '/dashboard' : '/login'}
          className={`relative flex flex-col items-center gap-1 pt-1 text-[11px] font-semibold transition-colors ${
            isProfile ? 'text-[#3B82F6]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isProfile && (
            <span className="absolute -top-1.5 h-[3px] w-11 rounded-full bg-[#3B82F6]" />
          )}
          <User className="h-5 w-5" />
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  );
}
