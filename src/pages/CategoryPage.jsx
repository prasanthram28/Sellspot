import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, SlidersHorizontal, BadgeCheck, Sparkles, Plus } from 'lucide-react';
import { CATEGORIES } from '../data/mockListings';
import { useListings } from '../context/ListingContext';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { slug } = useParams();
  const { listings, selectedCity } = useListings();
  const [sortBy, setSortBy] = useState('newest');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const isAllDeals = slug === 'all';
  const categoryInfo = CATEGORIES.find((c) => c.id === slug);

  const baseListings = isAllDeals
    ? listings
    : listings.filter((item) => item.category.toLowerCase() === slug?.toLowerCase());

  const filteredListings = baseListings
    .filter((item) => (!verifiedOnly ? true : item.verified))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      return 0;
    });

  const pageTitle = isAllDeals
    ? 'All Marketplace Deals'
    : `${categoryInfo ? categoryInfo.name : slug} Listings`;

  return (
    <div className="pt-4 pb-12">
      <CategoryBar />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-8">
        {/* Header & Filter Controls */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end justify-between border-b border-slate-200 dark:border-white/10 pb-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight capitalize text-slate-900 dark:text-white">
                {pageTitle}
              </h1>
              <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-0.5 text-xs font-extrabold text-amber-500">
                {filteredListings.length} {filteredListings.length === 1 ? 'ad' : 'ads'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Showing verified local & pan-India listings • Active zone:{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedCity}</span>
            </p>
          </div>

          {/* Sort & Verified Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVerifiedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                verifiedOnly
                  ? 'border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/25'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] text-slate-700 dark:text-slate-300 hover:border-blue-500/50'
              }`}
            >
              <BadgeCheck className="h-4 w-4" />
              Verified Sellers
            </button>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] px-3 py-2 text-xs">
              <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort listings"
                className="bg-transparent font-bold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="newest" className="bg-white dark:bg-[#0E1628]">
                  Sort: Featured & Newest
                </option>
                <option value="price-asc" className="bg-white dark:bg-[#0E1628]">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-white dark:bg-[#0E1628]">
                  Price: High to Low
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Listings Grid or Empty State */}
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredListings.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-12 text-center shadow-lg">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {verifiedOnly
                ? 'No verified-only ads match this filter'
                : 'No ads posted in this category yet'}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {verifiedOnly
                ? 'Try turning off the Verified Sellers filter or post a new listing.'
                : 'Be the first seller in your area to list an item here!'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {verifiedOnly && (
                <button
                  type="button"
                  onClick={() => setVerifiedOnly(false)}
                  className="rounded-xl border border-slate-200 dark:border-white/15 px-4 py-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
                >
                  Show All Sellers
                </button>
              )}
              <Link
                to="/post-ad"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition-all"
              >
                <Plus className="h-4 w-4" />
                Post an Ad Now
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
