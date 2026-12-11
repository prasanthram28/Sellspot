import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  Car,
  Smartphone,
  Bike,
  Laptop,
  Home,
  Sofa,
  Shirt,
  Dumbbell,
} from 'lucide-react';
import { CATEGORIES } from '../data/mockListings';
import { useListings } from '../context/ListingContext';

const ICON_MAP = {
  LayoutGrid,
  Car,
  Smartphone,
  Bike,
  Laptop,
  Home,
  Sofa,
  Shirt,
  Dumbbell,
};

export default function CategoryBar() {
  const { slug } = useParams();
  const { listings } = useListings();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-4 md:pt-10">
      {/* Section heading shown on tablet/desktop */}
      <div className="hidden md:flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Browse by Category
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Find pre-owned deals across 8 verified categories
          </p>
        </div>
        <Link
          to="/category/all"
          className="text-xs sm:text-sm font-extrabold text-blue-600 dark:text-amber-400 hover:underline"
        >
          View All ({listings.length}) →
        </Link>
      </div>

      {/* Horizontal Circular Icons on Mobile / Card Grid on Desktop */}
      <div className="flex items-center gap-4 overflow-x-auto pb-1 no-scrollbar md:grid md:grid-cols-5 lg:grid-cols-9 md:gap-3 md:overflow-visible">
        {CATEGORIES.map((cat, idx) => {
          const IconComponent = ICON_MAP[cat.icon] || LayoutGrid;
          const isActive = slug === cat.id || (!slug && cat.id === 'all');
          const isGoldRing = idx % 2 === 0;
          const itemCount =
            cat.id === 'all'
              ? listings.length
              : listings.filter((item) => item.category === cat.id).length;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="shrink-0"
            >
              <Link
                to={cat.id === 'all' ? '/category/all' : `/category/${cat.id}`}
                className="group flex flex-col items-center md:rounded-2xl md:border md:border-slate-200/90 md:dark:border-white/10 md:bg-white md:dark:bg-[#0E1628] md:p-3.5 md:hover:border-blue-500/50 transition-all"
              >
                <div
                  className={`flex h-13 w-13 items-center justify-center rounded-full border-2 transition-all ${
                    isActive
                      ? 'border-amber-400 bg-blue-600/25 text-amber-300 shadow-[0_0_14px_rgba(250,204,21,0.3)]'
                      : isGoldRing
                      ? 'border-[#FACC15]/85 bg-[#121B2E] text-[#FACC15] shadow-[0_0_12px_rgba(250,204,21,0.18)]'
                      : 'border-[#3B82F6]/85 bg-[#121B2E] text-[#60A5FA] shadow-[0_0_12px_rgba(59,130,246,0.18)]'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                </div>

                <span className="mt-2 text-[11px] md:text-xs font-semibold md:font-extrabold text-slate-700 dark:text-slate-200 truncate max-w-[68px] md:max-w-full">
                  {cat.id === 'all' ? 'All' : cat.name}
                </span>

                <span className="hidden md:inline text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {itemCount} {itemCount === 1 ? 'ad' : 'ads'}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
