import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Sparkles, Crown, ArrowUpRight } from 'lucide-react';
import SellSpotLogo from './SellSpotLogo';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';

const FOOTER_CATEGORIES = [
  { label: 'Vehicles & Cars', slug: 'vehicles' },
  { label: 'Mobiles & Tablets', slug: 'mobiles' },
  { label: 'Laptops & Electronics', slug: 'electronics' },
  { label: 'Real Estate & Property', slug: 'property' },
  { label: 'Motorcycles & Bikes', slug: 'bikes' },
  { label: 'Home & Furniture', slug: 'furniture' },
];

export default function Footer() {
  const { selectedCity } = useListings();
  const { user, isAdmin } = useAuth();

  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-blue-500/20 bg-white dark:bg-[#0A0F1D] text-slate-600 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <SellSpotLogo size="sm" withHexagon={false} />
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">
                  Sell<span className="text-blue-500">Spot</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500 mt-0.5">
                  India Marketplace
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              India’s hyperlocal marketplace to buy, sell, and discover verified deals across neighborhoods—from Vijayawada and Hyderabad to Bengaluru and beyond.
            </p>

            <div className="inline-flex items-center gap-2 rounded-xl border border-blue-500/25 bg-blue-500/10 px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Active Zone: {selectedCity}</span>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Top Categories
            </h3>
            <ul className="space-y-2 text-xs font-semibold">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-amber-400 transition-colors"
                  >
                    <span>{cat.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Marketplace & Seller Hub */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Marketplace & Seller Hub
            </h3>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <Link
                  to="/"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
                >
                  Explore Local Feed
                </Link>
              </li>
              <li>
                <Link
                  to={user ? '/post-ad' : '/login'}
                  className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
                >
                  <span>Post a Free Ad</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-1.5 font-extrabold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  <Crown className="h-3.5 w-3.5" />
                  <span>Pro Seller Membership Passes</span>
                </Link>
              </li>
              <li>
                <Link
                  to={user ? '/dashboard' : '/login'}
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
                >
                  My Seller Dashboard
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 font-extrabold text-blue-500 hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin Command Center</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Trust Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 dark:border-white/10 pt-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="font-extrabold text-slate-900 dark:text-white">SellSpot</span> India Marketplace. All rights reserved.
          </p>
          <div className="flex items-center gap-4 font-semibold">
            <span className="inline-flex items-center gap-1 text-blue-500">
              <ShieldCheck className="h-4 w-4" />
              Verified Local Sellers
            </span>
            <span className="inline-flex items-center gap-1 text-amber-500">
              <Sparkles className="h-4 w-4" />
              Zero Commission Deals
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
