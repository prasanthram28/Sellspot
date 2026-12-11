import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Crown,
  SearchX,
  TrendingUp,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/mockListings';
import { useListings } from '../context/ListingContext';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';

const TRENDING_TAGS = ['iPhone 15', 'Creta', 'MacBook Pro', 'Royal Enfield', 'Watch'];

export default function Home() {
  const { listings, searchQuery, setSearchQuery, selectedCity, detectLiveLocation } = useListings();
  const [activeTab, setActiveTab] = useState('all');
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  const filteredListings = listings.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (activeTab === 'featured') return item.featured;
    if (activeTab === 'verified') return item.verified;
    return true;
  });

  return (
    <div className="pt-4">
      {/* Midnight Royal Blue & Gold Moving Carousel Hero (Hidden on Mobile) */}
      <section className="hidden md:block mx-auto max-w-7xl px-4 sm:px-6 pt-2">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-gradient-to-br from-[#0F1B38] via-[#0B1326] to-[#080D1A] shadow-2xl">
          {/* Ambient Blue & Gold Glow Orbs */}
          <motion.div
            animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-12 -top-12 h-80 w-80 rounded-full bg-blue-500/25 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-16 left-1/4 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-12 min-h-[430px]">
            {/* Left Animated Copy */}
            <div className="lg:col-span-7 text-white">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 px-3.5 py-1 text-xs font-extrabold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {currentSlide.tag}
                </span>
                <button
                  onClick={detectLiveLocation}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-1 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  {selectedCity}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.4 }}
                >
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                    {currentSlide.title}{' '}
                    <span className="block bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                      {currentSlide.highlight}
                    </span>
                  </h1>

                  <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
                    {currentSlide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#deals"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all"
                >
                  {currentSlide.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-300 transition-all"
                >
                  <Crown className="h-4 w-4" />
                  Get Pro Seller Pass
                </Link>
              </div>

              {/* Trending Chips */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400 mr-1">
                  <TrendingUp className="h-4 w-4" />
                  Trending:
                </span>
                {TRENDING_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="rounded-lg bg-white/10 hover:bg-blue-600 hover:text-white px-3 py-1 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Moving Carousel Visual Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 0.92, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -15 }}
                  transition={{ duration: 0.45 }}
                  className="w-full overflow-hidden rounded-2xl border border-amber-400/30 bg-[#111B33]/90 p-3.5 backdrop-blur-md shadow-2xl"
                >
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl">
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.itemLabel}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 bottom-3 rounded-lg bg-slate-950/85 border border-amber-400/40 px-3.5 py-1.5 text-sm font-extrabold text-amber-400 backdrop-blur-md">
                      {currentSlide.priceTag}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 text-white">
                    <p className="text-sm font-bold truncate">{currentSlide.itemLabel}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Dots & Prev/Next Buttons */}
              <div className="mt-4 flex w-full items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        slideIdx === idx ? 'w-9 bg-amber-400' : 'w-2.5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Section */}
      <CategoryBar />

      {/* Product Recommendations Grid: Local Area First, Then Remaining Deals */}
      <section id="deals" className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 md:pt-12 space-y-14">
        {/* Section 1: Exact Location / Nearby Products First */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-500 mb-1">
                <MapPin className="h-3.5 w-3.5" />
                Priority Local Feed
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {searchQuery
                  ? `Search Results for "${searchQuery}"`
                  : `Deals Near ${selectedCity}`}
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] p-1 shadow-sm">
              {[
                { id: 'all', label: 'All Deals' },
                { id: 'featured', label: 'Featured' },
                { id: 'verified', label: 'Verified Sellers' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-600 dark:text-slate-300 hover:text-blue-500'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {(() => {
            const areaKeyword = selectedCity.split(',')[0].trim().toLowerCase();
            const cityKeyword = (selectedCity.split(',')[1] || '').trim().toLowerCase();

            const localMatches = filteredListings.filter(
              (item) =>
                item.location.toLowerCase().includes(areaKeyword) ||
                (cityKeyword && item.location.toLowerCase().includes(cityKeyword))
            );

            const otherDeals = filteredListings.filter(
              (item) => !localMatches.some((local) => local.id === item.id)
            );

            if (filteredListings.length === 0) {
              return (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-white dark:bg-[#0E1628] py-16 text-center">
                  <SearchX className="h-12 w-12 text-slate-400 mb-3" />
                  <h3 className="text-base font-bold">No matching listings found</h3>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveTab('all');
                    }}
                    className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              );
            }

            return (
              <div className="space-y-14">
                {localMatches.length > 0 ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                    {localMatches.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 text-sm text-slate-600 dark:text-slate-300">
                    No direct ads posted in <strong>{selectedCity}</strong> yet—showing top deals from nearby cities below!
                  </div>
                )}

                {/* Section 2: Remaining Products */}
                {otherDeals.length > 0 && (
                  <div>
                    <div className="mb-6">
                      <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        More Deals Across India
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Explore verified listings from other cities
                      </p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                      {otherDeals.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}
