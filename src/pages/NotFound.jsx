import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-8 sm:p-12 shadow-2xl"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-400">
          <Compass className="h-8 w-8" />
        </div>

        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
          Error 404 • Off the Radar
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          Listing or Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          This item may have already been sold or the link you followed doesn’t exist on SellSpot.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all"
          >
            <Home className="h-4 w-4" />
            Back to Live Marketplace
          </Link>
          <Link
            to="/category/all"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#131C31] px-5 py-3 text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors"
          >
            <Search className="h-4 w-4 text-blue-500" />
            Browse All Deals
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
