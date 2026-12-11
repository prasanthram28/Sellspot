import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, animate } from 'framer-motion';
import {
  Package,
  Crown,
  MessageSquare,
  IndianRupee,
  MapPin,
  BadgeCheck,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Heart,
  Send,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';

// Smooth Rolling Number Counter Component
function AnimatedNumber({ value, prefix = '', suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

const kpiContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const kpiCardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

export default function UserDashboard() {
  const { user, freeAdsLeft } = useAuth();
  const {
    listings,
    selectedCity,
    deleteListing,
    toggleSoldStatus,
    updateListingPrice,
    inquiries,
    respondToInquiry,
    wishlist,
  } = useListings();

  const [activeTab, setActiveTab] = useState('listings');
  const [editingId, setEditingId] = useState(null);
  const [draftPrice, setDraftPrice] = useState('');
  const [replyText, setReplyText] = useState({});

  // Match ads created by this user; fallback to starter ads so dashboard is immediately interactive
  const userOwnedAds = listings.filter(
    (item) =>
      (item.sellerEmail && item.sellerEmail === user?.email) ||
      item.sellerName?.toLowerCase() === user?.name?.toLowerCase()
  );
  const myListings = userOwnedAds.length > 0 ? userOwnedAds : listings.slice(0, 4);

  const activeCount = myListings.filter((item) => !item.sold).length;
  const featuredCount = myListings.filter((item) => item.featured).length;
  const totalPortfolioValue = myListings.reduce((sum, item) => sum + Number(item.price), 0);
  const pendingOffersCount = inquiries.filter((i) => i.status === 'pending').length;

  const savedWishlistItems = listings.filter((item) =>
    wishlist.map(String).includes(String(item.id))
  );

  // Quota calculation for animated circular progress ring
  const totalQuota = user?.membership ? user.membership.adsRemaining + myListings.length : 2;
  const remainingQuota = user?.membership ? user.membership.adsRemaining : freeAdsLeft;
  const quotaPercent = Math.min(100, Math.round((remainingQuota / Math.max(1, totalQuota)) * 100));

  const handleSavePrice = (id) => {
    const parsed = Number(draftPrice);
    if (parsed > 0) {
      updateListingPrice(id, parsed);
    }
    setEditingId(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-16">
      {/* Breadcrumb & Animated Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
      >
        <div>
          <p className="text-xs font-semibold text-slate-400 mb-1.5">
            Dashboard <span className="mx-1.5">/</span> Overview
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <span>Welcome Back, {user?.name || 'Seller'}</span>
            <motion.span
              animate={{ rotate: [0, 18, -10, 18, 0] }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="inline-block origin-bottom-right"
            >
              👋
            </motion.span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your listings, track buyer offers, and monitor your SellSpot membership
          </p>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] px-4 py-2.5 text-xs shadow-sm"
        >
          <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
          <span className="font-bold text-slate-800 dark:text-slate-200">{selectedCity}</span>
          <span className="text-slate-400">•</span>
          <span className="inline-flex items-center gap-1 font-extrabold text-emerald-500">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified Seller
          </span>
        </motion.div>
      </motion.div>

      {/* 4 Staggered KPI Summary Cards */}
      <motion.div
        variants={kpiContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
      >
        {/* Card 1: Active Listings */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-600/10 to-transparent dark:bg-[#0E1628] p-5 shadow-lg shadow-blue-950/10"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Active Listings</span>
            <Package className="h-4 w-4 text-blue-500" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
            <AnimatedNumber value={activeCount} suffix=" Ads Live" />
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {activeCount} active, {featuredCount} featured
          </p>
          <div className="mt-4 border-t border-slate-100 dark:border-white/5 pt-2.5 flex items-center gap-1 text-[11px] font-semibold text-blue-500">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <TrendingUp className="h-3.5 w-3.5" />
            </motion.div>
            +1,240 views this week
          </div>
        </motion.div>

        {/* Card 2: Quota & Subscription with Animated Circular Ring */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-400/10 to-transparent dark:bg-[#0E1628] p-5 shadow-lg shadow-amber-950/10 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Quota & Subscription
              </p>
              <p className="mt-2.5 text-lg font-extrabold text-slate-900 dark:text-white">
                {user?.membership ? user.membership.name : 'Free Trial Plan'}
              </p>
            </div>

            {/* Self-Drawing Circular Quota Ring */}
            <div className="relative flex h-14 w-14 items-center justify-center shrink-0">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-slate-200 dark:text-white/10"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: quotaPercent / 100 }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                />
              </svg>
              <div className="absolute text-center leading-none">
                <span className="block text-[11px] font-black text-slate-900 dark:text-white">
                  {remainingQuota}/{totalQuota}
                </span>
                <span className="text-[8px] text-slate-400">Left</span>
              </div>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-100 dark:border-white/5 pt-2.5 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">
              {user?.membership ? `Valid ${user.membership.expiresIn}` : '2 Free Ads Included'}
            </span>
            <Link to="/membership" className="font-extrabold text-blue-500 hover:underline">
              Upgrade Plan
            </Link>
          </div>
        </motion.div>

        {/* Card 3: Buyer Offers & Messages */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/10 to-transparent dark:bg-[#0E1628] p-5 shadow-lg shadow-sky-950/10"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Buyer Offers & Messages</span>
            <MessageSquare className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
            <AnimatedNumber value={inquiries.length} suffix=" New Inquiries" />
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {pendingOffersCount} Pending Offers awaiting reply
          </p>
          <div className="mt-4 border-t border-slate-100 dark:border-white/5 pt-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('offers')}
              className="text-[11px] font-extrabold text-amber-500 hover:underline cursor-pointer"
            >
              Review Buyer Offers →
            </button>
          </div>
        </motion.div>

        {/* Card 4: Total Portfolio Value */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/10 to-transparent dark:bg-[#0E1628] p-5 shadow-lg shadow-emerald-950/10"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Total Listed Value</span>
            <IndianRupee className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-2xl font-black text-blue-600 dark:text-amber-400">
            <AnimatedNumber value={totalPortfolioValue} prefix="₹" />
          </p>
          <div className="mt-2">
            <span className="inline-block rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-500">
              +18% vs last month
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Navigation Tabs with Gliding Underline */}
      <div className="flex flex-wrap items-center gap-6 border-b border-slate-200 dark:border-white/10 mb-7 text-sm font-bold">
        {[
          { id: 'listings', label: `All My Listings (${myListings.length})` },
          { id: 'offers', label: `Buyer Offers & Chat (${inquiries.length})` },
          { id: 'wishlist', label: `Saved Favorites (${savedWishlistItems.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3.5 transition-colors relative cursor-pointer ${
              activeTab === tab.id
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="userDashTabUnderline"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Split Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Main Area (8 Columns) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {activeTab === 'listings' && (
              <motion.div
                key="listings-tab"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] p-5 sm:p-6 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <h2 className="text-lg font-extrabold">
                    All My Listings ({myListings.length})
                  </h2>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                    <Link
                      to="/post-ad"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-blue-600/25 hover:bg-blue-500 transition-all"
                    >
                      <Plus className="h-4 w-4" />
                      Post New Ad
                    </Link>
                  </motion.div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 dark:border-white/10 text-[11px] uppercase text-slate-400">
                      <tr>
                        <th className="pb-3 pr-4">Product Name</th>
                        <th className="pb-3 px-3">Price</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 pl-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      <AnimatePresence initial={false}>
                        {myListings.map((item) => (
                          <motion.tr
                            key={item.id}
                            layout
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                            className="group hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                          >
                            <td className="py-4 pr-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className={`h-12 w-14 rounded-xl object-cover shrink-0 transition-all ${
                                    item.sold ? 'grayscale opacity-60' : ''
                                  }`}
                                />
                                <div className="min-w-0">
                                  <Link
                                    to={`/product/${item.id}`}
                                    className="block truncate max-w-[200px] font-extrabold text-slate-900 dark:text-white hover:text-blue-500"
                                  >
                                    {item.title}
                                  </Link>
                                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                    {item.location}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="py-4 px-3 font-extrabold text-blue-600 dark:text-amber-400 whitespace-nowrap">
                              {editingId === item.id ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="number"
                                    value={draftPrice}
                                    onChange={(e) => setDraftPrice(e.target.value)}
                                    className="w-24 rounded-lg border border-blue-500 bg-slate-50 dark:bg-[#131C31] px-2 py-1 text-xs text-slate-900 dark:text-white"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleSavePrice(item.id)}
                                    className="rounded-lg bg-blue-600 px-2 py-1 text-[10px] font-bold text-white cursor-pointer"
                                  >
                                    Save
                                  </button>
                                </div>
                              ) : (
                                `₹${Number(item.price).toLocaleString('en-IN')}`
                              )}
                            </td>

                            <td className="py-4 px-3 whitespace-nowrap">
                              <div className="flex flex-wrap gap-1">
                                {item.sold ? (
                                  <span className="rounded bg-slate-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase text-slate-400">
                                    Sold
                                  </span>
                                ) : (
                                  <>
                                    {item.featured && (
                                      <span className="rounded bg-amber-400/20 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-400">
                                        Featured
                                      </span>
                                    )}
                                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase text-emerald-400">
                                      Active
                                    </span>
                                  </>
                                )}
                              </div>
                            </td>

                            <td className="py-4 pl-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.93 }}
                                  onClick={() => toggleSoldStatus(item.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-2.5 py-1.5 text-[11px] font-bold hover:border-blue-500 transition-colors cursor-pointer"
                                >
                                  {item.sold ? (
                                    <>
                                      <RotateCcw className="h-3 w-3 text-blue-400" />
                                      Re-list
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                                      Mark as Sold
                                    </>
                                  )}
                                </motion.button>

                                {!item.sold && (
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.93 }}
                                    onClick={() => {
                                      setEditingId(item.id);
                                      setDraftPrice(item.price);
                                    }}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-2.5 py-1.5 text-[11px] font-bold hover:border-amber-400 transition-colors cursor-pointer"
                                  >
                                    <Edit3 className="h-3 w-3 text-amber-400" />
                                    Edit Price
                                  </motion.button>
                                )}

                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => deleteListing(item.id)}
                                  title="Delete Listing"
                                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'offers' && (
              <motion.div
                key="offers-tab"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] p-6 shadow-lg space-y-4"
              >
                <h2 className="text-lg font-extrabold">Buyer Offers & Direct Chat</h2>
                {inquiries.map((inq, index) => (
                  <motion.div
                    key={inq.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold">
                          {inq.buyerName}{' '}
                          <span className="text-xs font-normal text-slate-400">
                            on {inq.productTitle}
                          </span>
                        </p>
                        <p className="text-xs font-extrabold text-amber-400 mt-0.5">
                          Offered ₹{Number(inq.offeredPrice).toLocaleString('en-IN')} • {inq.time}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                          inq.status === 'accepted'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-amber-400/20 text-amber-400'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                      “{inq.message}”
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {inq.status === 'pending' && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => respondToInquiry(inq.id, 'accepted')}
                          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-500 cursor-pointer"
                        >
                          Accept Offer
                        </motion.button>
                      )}
                      <input
                        type="text"
                        value={replyText[inq.id] || ''}
                        onChange={(e) =>
                          setReplyText({ ...replyText, [inq.id]: e.target.value })
                        }
                        placeholder="Write a quick reply..."
                        className="flex-1 min-w-[180px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B1221] px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setReplyText({ ...replyText, [inq.id]: '' })}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 dark:bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-600 cursor-pointer"
                      >
                        <Send className="h-3 w-3" />
                        Send
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist-tab"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] p-6 shadow-lg"
              >
                <h2 className="text-lg font-extrabold mb-4">
                  Saved Favorites ({savedWishlistItems.length})
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {savedWishlistItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -3 }}
                    >
                      <Link
                        to={`/product/${item.id}`}
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-3 hover:border-blue-500 transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-16 w-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold">{item.title}</p>
                          <p className="text-sm font-black text-blue-600 dark:text-amber-400 mt-0.5">
                            ₹{Number(item.price).toLocaleString('en-IN')}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">{item.location}</p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Sidebar: Recent Buyer Offers + Seller Growth Tips (4 Columns) */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] p-5 shadow-lg">
            <h3 className="text-base font-extrabold mb-4">Recent Buyer Offers</h3>
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <motion.div
                  key={inq.id}
                  whileHover={{ x: 3 }}
                  className="rounded-2xl border border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-3.5"
                >
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {inq.buyerName}{' '}
                    <span className="font-normal text-slate-400">on {inq.productTitle}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">
                    Offered{' '}
                    <strong className="text-amber-400">
                      ₹{Number(inq.offeredPrice).toLocaleString('en-IN')}
                    </strong>{' '}
                    • “{inq.message}”
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    {inq.status === 'pending' && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => respondToInquiry(inq.id, 'accepted')}
                        className="rounded-lg bg-blue-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-blue-500 cursor-pointer"
                      >
                        Accept
                      </motion.button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveTab('offers')}
                      className="rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1 text-[11px] font-bold hover:border-blue-500 cursor-pointer"
                    >
                      Chat
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-950/40 to-white dark:to-[#0E1628] p-5 shadow-lg"
          >
            <div className="flex items-center gap-2 text-sm font-extrabold mb-3">
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
              </motion.div>
              Seller Tips & Growth
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <Crown className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Upgrade to <strong>SellSpot Pro</strong> to reach 5x more local buyers in{' '}
                  {selectedCity.split(',')[0]}.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Heart className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  Listings with 3+ photos and bill details sell 2.4x faster on SellSpot.
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
