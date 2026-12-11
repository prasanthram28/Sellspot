import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MapPin, BadgeCheck, Star, Camera } from 'lucide-react';
import { useListings } from '../context/ListingContext';

export default function ProductCard({ product, index = 0 }) {
  const { wishlist, toggleWishlist, showToast } = useListings();
  const isSaved = wishlist.map(String).includes(String(product.id));
  const photoCount = product.gallery?.length || 1;

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(String(product.id));
    showToast?.(isSaved ? 'Removed from Wishlist' : 'Saved to your Wishlist!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] shadow-sm hover:border-blue-500/60 hover:shadow-2xl hover:shadow-blue-950/30 transition-all"
    >
      {/* Heart / Favorite Button */}
      <button
        type="button"
        onClick={handleHeartClick}
        aria-label={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
        className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80 hover:scale-110 transition-all cursor-pointer"
      >
        <Heart
          className={`h-4.5 w-4.5 transition-colors ${
            isSaved ? 'fill-rose-500 text-rose-500' : 'text-white'
          }`}
        />
      </button>

      {/* Top Left Overlay Badges */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.sold && (
          <span className="w-fit rounded-md bg-rose-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
            Sold
          </span>
        )}
        {product.featured && (
          <span className="w-fit rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow">
            Featured
          </span>
        )}
        {product.condition && (
          <span className="w-fit rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
            {product.condition}
          </span>
        )}
      </div>

      <Link to={`/product/${product.id}`} className="flex flex-1 flex-col">
        {/* Image Container */}
        <div className="relative h-52 w-full overflow-hidden bg-slate-200 dark:bg-[#152038]">
          <img
            src={product.image}
            alt={product.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';
            }}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              product.sold ? 'opacity-65 grayscale-[30%]' : ''
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent" />
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white">
            <span className="flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 backdrop-blur-sm">
              <Camera className="h-3 w-3 text-blue-400" />
              1/{photoCount}
            </span>
            {product.rating && (
              <span className="flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 backdrop-blur-sm">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-extrabold text-blue-600 dark:text-amber-400">
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </p>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{Number(product.originalPrice).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {product.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                  <BadgeCheck className="h-3 w-3" />
                  Verified
                </span>
              )}
            </div>

            <h3 className="mt-1.5 line-clamp-1 text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 transition-colors">
              {product.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
              {product.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1 truncate">
              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{product.location}</span>
            </span>
            <span className="shrink-0">{product.timeAgo}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
