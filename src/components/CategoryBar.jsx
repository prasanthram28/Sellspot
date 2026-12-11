import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Car,
  Smartphone,
  Laptop,
  Home,
  Bike,
  Sofa,
  Shirt,
  Wrench,
  Refrigerator,
  Watch,
  LayoutGrid,
} from 'lucide-react';
import { CATEGORIES } from '../data/mockListings';
import { useListings } from '../context/ListingContext';

const ICON_MAP = {
  Car,
  Smartphone,
  Laptop,
  Home,
  Bike,
  Sofa,
  Shirt,
  Wrench,
  Refrigerator,
  Watch,
  LayoutGrid,
};

export default function CategoryBar() {
  const { slug } = useParams();
  const { listings } = useListings();

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 pt-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Browse by Category
        </h2>
        {slug && (
          <Link
            to="/"
            className="text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Back to All Deals
          </Link>
        )}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
        {CATEGORIES.map((cat, idx) => {
          const IconComponent = ICON_MAP[cat.icon] || LayoutGrid;
          const isActive = slug === cat.id || (!slug && cat.id === 'all');
          const itemCount =
            cat.id === 'all'
              ? listings.length
              : listings.filter((item) => item.category === cat.id).length;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <Link
                to={cat.id === 'all' ? '/category/all' : `/category/${cat.id}`}
                className={`group flex flex-col items-center rounded-2xl border p-3.5 transition-all ${
                  isActive
                    ? 'border-blue-500 bg-blue-600/15 shadow-lg shadow-blue-950/15'
                    : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0E1628] hover:border-blue-500/50 hover:-translate-y-1'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? 'border-amber-400/60 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow'
                      : 'border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-amber-400 group-hover:bg-blue-600 group-hover:text-white'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="mt-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {cat.name}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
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
