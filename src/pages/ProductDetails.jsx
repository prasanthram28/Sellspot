import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  BadgeCheck,
  Heart,
  Share2,
  MessageSquare,
  ShieldAlert,
  CheckCircle2,
  Flag,
  X,
  IndianRupee,
  Send,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const REPORT_REASONS = [
  'Suspected fraud or fake listing',
  'Duplicate or spam advertisement',
  'Misleading price or condition',
  'Prohibited or inappropriate item',
];

export default function ProductDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const {
    listings,
    wishlist,
    toggleWishlist,
    showToast,
    submitOffer,
    reportListing,
  } = useListings();

  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [offerSent, setOfferSent] = useState(false);

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportDetails, setReportDetails] = useState('');
  const [reported, setReported] = useState(false);

  const [contactPinned, setContactPinned] = useState(false);

  const product = listings.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <div className="pt-20 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Product not found</h2>
        <Link to="/" className="mt-4 inline-block text-blue-500 font-bold hover:underline">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const isSaved = wishlist.map(String).includes(String(product.id));
  const numericPrice = Number(product.price) || 0;

  const similarProducts = listings.filter(
    (item) => item.category === product.category && String(item.id) !== String(product.id)
  );

  const bottomRecommendations =
    similarProducts.length > 0
      ? similarProducts
      : listings.filter((item) => String(item.id) !== String(product.id)).slice(0, 4);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast?.('Listing link copied to clipboard!');
  };

  const openOfferModal = () => {
    setOfferAmount(String(Math.round(numericPrice * 0.92)));
    setOfferMessage(`Hi ${product.sellerName}, is this still available?`);
    setOfferModalOpen(true);
  };

  const handleSendOffer = (e) => {
    e.preventDefault();
    submitOffer?.({
      listingId: product.id,
      listingTitle: product.title,
      buyerName: user?.name || 'Verified Buyer',
      amount: Number(offerAmount) || numericPrice,
      message: offerMessage,
    });
    setOfferSent(true);
    setOfferModalOpen(false);
    showToast?.(`Offer of ₹${Number(offerAmount).toLocaleString('en-IN')} sent to ${product.sellerName}!`);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    reportListing?.({
      listingId: product.id,
      listingTitle: product.title,
      reason: reportReason,
      details: reportDetails,
      reportedBy: user?.name || 'Marketplace Visitor',
    });
    setReported(true);
    setReportModalOpen(false);
    showToast?.('Ad flagged for Admin review. Thank you!', 'error');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 pt-4 pb-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: Product Image & Description */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-[#0E1628] shadow-xl">
            {product.sold && (
              <span className="absolute left-4 top-4 z-10 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white shadow-lg">
                Sold Out
              </span>
            )}
            <img
              src={product.image}
              alt={product.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80';
              }}
              className={`h-[340px] sm:h-[460px] w-full object-cover ${
                product.sold ? 'opacity-75 grayscale-[25%]' : ''
              }`}
            />
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-[#0E1628] p-6 sm:p-8 shadow-lg">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-500/15 border border-blue-500/25 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {product.category}
              </span>
              {product.condition && (
                <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-3 py-1 text-xs font-extrabold text-amber-600 dark:text-amber-400">
                  {product.condition}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1 font-semibold">
                <MapPin className="h-4 w-4 text-amber-500" />
                {product.location}
              </span>
              <span>•</span>
              <span>Posted {product.timeAgo}</span>
            </div>

            <hr className="my-6 border-slate-200 dark:border-white/10" />

            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {product.description}
            </p>
          </div>
        </motion.div>

        {/* Right: Price, Hover-Reveal Seller Contact & Safety Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-5"
        >
          <div className="rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-6 shadow-xl">
            {/* Price & Wishlist / Copy Link Actions */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-3xl font-black text-blue-600 dark:text-amber-400">
                  ₹{numericPrice.toLocaleString('en-IN')}
                </p>
                {product.originalPrice && (
                  <p className="text-xs text-slate-400 line-through">
                    ₹{Number(product.originalPrice).toLocaleString('en-IN')}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleWishlist(product.id);
                    showToast?.(isSaved ? 'Removed from Wishlist' : 'Saved to your Wishlist!');
                  }}
                  title={isSaved ? 'Remove from Wishlist' : 'Save to Wishlist'}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-2.5 hover:border-rose-500/50 transition-colors cursor-pointer"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copy Listing Link"
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-2.5 text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors cursor-pointer"
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Hover-Reveal Seller Contact Card */}
            <div
              onClick={() => setContactPinned((prev) => !prev)}
              className="group mt-6 rounded-2xl border border-slate-200/80 dark:border-blue-500/20 bg-slate-50 dark:bg-[#131C31] p-4 transition-all hover:border-blue-500/60 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-black text-white shadow shrink-0">
                    {product.sellerName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {product.sellerName}
                      </p>
                      {product.verified && (
                        <BadgeCheck className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {product.sellerJoined}
                    </p>
                  </div>
                </div>
                <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-[10px] font-extrabold text-amber-600 dark:text-amber-400">
                  Hover for Contact
                </span>
              </div>

              {/* Smoothly Revealed on Hover (or Tap on Mobile) */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  contactPinned
                    ? 'max-h-48 opacity-100 mt-3 pt-3 border-t border-slate-200/70 dark:border-white/10'
                    : 'max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 group-hover:mt-3 group-hover:pt-3 group-hover:border-t group-hover:border-slate-200/70 dark:group-hover:border-white/10'
                }`}
              >
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Phone className="h-3.5 w-3.5 text-blue-500" />
                      Phone / Call:
                    </span>
                    <a
                      href={`tel:${product.sellerPhone || '+919848041290'}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-extrabold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {product.sellerPhone || '+91 98480 41290'}
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                      WhatsApp:
                    </span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      {product.sellerWhatsApp || product.sellerPhone || '+91 98480 41290'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-slate-500 shrink-0">
                      <MapPin className="h-3.5 w-3.5 text-amber-500" />
                      Meetup Spot:
                    </span>
                    <span className="truncate font-bold text-slate-800 dark:text-slate-200">
                      {product.meetupSpot || product.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Make Offer / Sold Status */}
            {product.sold ? (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/15 py-3.5 text-sm font-extrabold text-rose-500">
                This Item Has Been Marked as Sold
              </div>
            ) : offerSent ? (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/15 py-3.5 text-sm font-extrabold text-blue-600 dark:text-blue-400">
                <CheckCircle2 className="h-5 w-5" />
                Offer Sent to {product.sellerName}!
              </div>
            ) : (
              <button
                type="button"
                onClick={openOfferModal}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                Chat with Seller / Make Offer
              </button>
            )}
          </div>

          {/* Buyer Safety Tips */}
          <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-2 font-extrabold text-amber-600 dark:text-amber-400 mb-1">
              <ShieldAlert className="h-4 w-4" />
              Safety Tips for Buyers
            </div>
            Meet in a public, well-lit location and inspect the item thoroughly before transferring payment.
          </div>

          {/* Report Ad Strip */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1628] px-4 py-3 text-xs">
            <span className="text-slate-500">Ad ID: #{product.id}</span>
            {reported ? (
              <span className="font-bold text-rose-500">Flagged for Review</span>
            ) : (
              <button
                type="button"
                onClick={() => setReportModalOpen(true)}
                className="inline-flex items-center gap-1.5 font-bold text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
              >
                <Flag className="h-3.5 w-3.5" />
                Report this ad
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Similar Products Section */}
      <section className="mt-16 border-t border-slate-200 dark:border-white/10 pt-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {similarProducts.length > 0 ? 'Similar Products' : 'More Deals You Might Like'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Related listings in <span className="capitalize font-semibold">{product.category}</span>
            </p>
          </div>
          <Link
            to={`/category/${product.category}`}
            className="text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View All in {product.category}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bottomRecommendations.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Make Offer Modal */}
      <AnimatePresence>
        {offerModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="w-full max-w-md rounded-3xl border border-blue-500/30 bg-white dark:bg-[#0E1628] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3.5">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Make an Offer to {product.sellerName}
                </h3>
                <button
                  type="button"
                  onClick={() => setOfferModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSendOffer} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Your Offer Price (Listed: ₹{numericPrice.toLocaleString('en-IN')})
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-2.5">
                    <IndianRupee className="h-4 w-4 text-amber-400 mr-1.5" />
                    <input
                      type="number"
                      required
                      min="1"
                      value={offerAmount}
                      onChange={(e) => setOfferAmount(e.target.value)}
                      className="w-full bg-transparent text-base font-extrabold text-slate-900 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div className="mt-2 flex gap-2">
                    {[
                      { label: 'Asking Price', factor: 1 },
                      { label: '5% Off', factor: 0.95 },
                      { label: '10% Off', factor: 0.9 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setOfferAmount(String(Math.round(numericPrice * preset.factor)))}
                        className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Message to Seller
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={offerMessage}
                    onChange={(e) => setOfferMessage(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] p-3 text-xs text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Offer Now
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Report Ad Modal */}
      <AnimatePresence>
        {reportModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-white dark:bg-[#0E1628] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3.5">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-rose-500">
                  <Flag className="h-4 w-4" />
                  Report Advertisement
                </h3>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleReportSubmit} className="mt-4 space-y-4">
                <div className="space-y-2">
                  {REPORT_REASONS.map((reason) => (
                    <label
                      key={reason}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-xs font-bold cursor-pointer transition-colors ${
                        reportReason === reason
                          ? 'border-rose-500 bg-rose-500/10 text-rose-500'
                          : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="reportReason"
                        checked={reportReason === reason}
                        onChange={() => setReportReason(reason)}
                        className="accent-rose-500"
                      />
                      <span>{reason}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Share any helpful details for our moderation team..."
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#131C31] p-3 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-rose-600 py-3 text-sm font-extrabold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  Submit Report to Admin
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
