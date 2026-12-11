import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useListings } from '../context/ListingContext';

export default function WishlistDrawer() {
  const { listings, wishlist, toggleWishlist, wishlistOpen, setWishlistOpen } = useListings();

  const normalizedWishlist = wishlist.map(String);
  const savedItems = listings.filter((item) =>
    normalizedWishlist.includes(String(item.id))
  );
  const totalSavedValue = savedItems.reduce((acc, item) => acc + Number(item.price), 0);

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          {/* Dark Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm"
          />

          {/* Slide-Over Favorites Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[90] flex w-full max-w-md flex-col border-l border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0B1221] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                  <Heart className="h-5 w-5 fill-rose-500" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    My Favorite Deals
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {savedItems.length} {savedItems.length === 1 ? 'item' : 'items'} saved in wishlist
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Saved Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
              {savedItems.length > 0 ? (
                savedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111B33] p-3 hover:border-blue-500/40 transition-colors"
                  >
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setWishlistOpen(false)}
                      className="shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-18 w-20 rounded-xl object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setWishlistOpen(false)}
                        className="block truncate text-sm font-bold text-slate-900 dark:text-white hover:text-blue-500"
                      >
                        {item.title}
                      </Link>
                      <p className="text-sm font-extrabold text-blue-600 dark:text-amber-400 mt-0.5">
                        ₹{Number(item.price).toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.location}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(String(item.id))}
                      title="Remove from Favorites"
                      className="rounded-xl p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-400 mb-4">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">
                    No favorites yet
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs leading-relaxed">
                    Click the heart icon on the top-right of any product card to save it to your favorites list.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {savedItems.length > 0 && (
              <div className="border-t border-slate-200 dark:border-white/10 p-6 bg-slate-50/80 dark:bg-[#080E1A]">
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    Total Favorites Value
                  </span>
                  <span className="text-lg font-extrabold text-blue-600 dark:text-amber-400">
                    ₹{totalSavedValue.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Continue Browsing
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
