import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, animate } from 'framer-motion';
import {
  LayoutDashboard,
  ClipboardCheck,
  Users,
  CreditCard,
  BarChart3,
  Megaphone,
  ShieldCheck,
  Search,
  MapPin,
  Crown,
  IndianRupee,
  Package,
  MessageSquare,
  Star,
  BadgeCheck,
  Trash2,
  Sparkles,
  Send,
  Calendar,
  Plus,
  TrendingUp,
  Flag,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';
import SellSpotLogo from '../components/SellSpotLogo';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
  { id: 'moderation', label: 'Listing Moderation', icon: ClipboardCheck },
  { id: 'sellers', label: 'Seller Accounts', icon: Users },
  { id: 'memberships', label: 'Memberships & Revenue', icon: CreditCard },
  { id: 'analytics', label: 'Regional Analytics', icon: BarChart3 },
  { id: 'broadcasts', label: 'System Broadcasts', icon: Megaphone },
  { id: 'kyc', label: 'KYC Verification', icon: ShieldCheck },
];

const INITIAL_SELLERS = [
  {
    id: 's1',
    name: 'Prasanthrama11',
    email: 'prasanthrama11@gmail.com',
    city: 'Satavahana Nagar, Hyderabad',
    plan: 'Free Trial (2/2)',
    planTier: 'Free',
    adsCount: 2,
    kyc: 'Verified',
  },
  {
    id: 's2',
    name: 'Rohan Reddy',
    email: 'rohan.reddy@gmail.com',
    city: 'Benz Circle, Vijayawada',
    plan: 'SellSpot Pro (₹299)',
    planTier: 'Pro',
    adsCount: 9,
    kyc: 'Verified',
  },
  {
    id: 's3',
    name: 'Suresh K.',
    email: 'suresh.k@yahoo.com',
    city: 'Kaza, Mangalagiri, AP',
    plan: 'Starter Pass (₹99)',
    planTier: 'Starter',
    adsCount: 3,
    kyc: 'Pending',
  },
  {
    id: 's4',
    name: 'Anita Sen',
    email: 'anita.sen@outlook.com',
    city: 'Gachibowli, Hyderabad',
    plan: 'Dealer Elite (₹799)',
    planTier: 'Dealer',
    adsCount: 24,
    kyc: 'Verified',
  },
];

const MEMBERSHIP_TIERS = [
  {
    id: 'starter',
    name: 'Starter Pass',
    price: 99,
    subscribers: 1240,
    adsQuota: '5 Featured Ads / mo',
    badgeColor: 'text-sky-400 border-sky-400/30 bg-sky-500/10',
  },
  {
    id: 'pro',
    name: 'SellSpot Pro',
    price: 299,
    subscribers: 860,
    adsQuota: '15 Spotlight Ads + Blue Badge',
    badgeColor: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
  },
  {
    id: 'dealer',
    name: 'Dealer Elite',
    price: 799,
    subscribers: 195,
    adsQuota: 'Unlimited Listings + Storefront',
    badgeColor: 'text-blue-400 border-blue-500/40 bg-blue-600/15',
  },
];

const REGIONAL_STATS = [
  { rank: 1, region: 'Vijayawada / Guntur (AP)', share: 42, gmv: '₹10,43,860', coords: { top: '56%', left: '62%' } },
  { rank: 2, region: 'Hyderabad / Secunderabad (TS)', share: 31, gmv: '₹7,70,470', coords: { top: '44%', left: '53%' } },
  { rank: 3, region: 'Bengaluru Urban (KA)', share: 27, gmv: '₹6,71,070', coords: { top: '76%', left: '47%' } },
];

function AnimatedNumber({ value, prefix = '', suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.0,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const {
    listings,
    deleteListing,
    toggleFeatured,
    toggleVerified,
    inquiries,
    reports = [],
    addNotification,
    showToast,
  } = useListings();

  const [activeSection, setActiveSection] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [sellers, setSellers] = useState(INITIAL_SELLERS);
  const [tiers, setTiers] = useState(MEMBERSHIP_TIERS);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [broadcastHistory, setBroadcastHistory] = useState([
    {
      id: 'b1',
      title: 'Weekend Zero-Commission Spotlight',
      body: 'All Pro & Dealer Elite listings boosted across Vijayawada & Hyderabad.',
      time: 'Today, 10:30 AM',
    },
  ]);

  // Dynamic Platform KPIs
  const totalCatalogValue = listings.reduce((sum, item) => sum + Number(item.price), 0);
  const featuredCount = listings.filter((item) => item.featured).length;
  const verifiedCount = listings.filter((item) => item.verified).length;
  const totalSubscriptionMRR = tiers.reduce(
    (sum, tier) => sum + tier.price * tier.subscribers,
    0
  );

  const filteredListings = listings.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sellerName || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSellers = sellers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBroadcastSubmit = (e) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastBody.trim()) return;
    addNotification(`📢 ${broadcastTitle.trim()}`, broadcastBody.trim());
    setBroadcastHistory((prev) => [
      {
        id: Date.now().toString(),
        title: broadcastTitle.trim(),
        body: broadcastBody.trim(),
        time: 'Just now',
      },
      ...prev,
    ]);
    showToast?.('System broadcast delivered to all active users!');
    setBroadcastTitle('');
    setBroadcastBody('');
    setBroadcastOpen(false);
  };

  const handleVerifySeller = (id) => {
    setSellers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, kyc: 'Verified' } : s))
    );
    addNotification('KYC Approved', 'Seller account verified with blue trust badge.');
    showToast?.('Seller KYC verified!');
  };

  const handleUpgradeSeller = (id) => {
    setSellers((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, plan: 'SellSpot Pro (₹299)', planTier: 'Pro' } : s
      )
    );
    setTiers((prev) =>
      prev.map((t) => (t.id === 'pro' ? { ...t, subscribers: t.subscribers + 1 } : t))
    );
    addNotification('Seller Pass Activated', 'Granted SellSpot Pro access to member.');
    showToast?.('Granted SellSpot Pro membership pass!');
  };

  return (
    <div className="min-h-screen pt-4 pb-16 px-3 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-[1440px] rounded-3xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-[#080D19] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
      >
        {/* LEFT EXECUTIVE SIDEBAR */}
        <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#0B1222] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 pb-6 border-b border-slate-200 dark:border-white/10">
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.06 }}
                transition={{ duration: 0.4 }}
              >
                <SellSpotLogo size="sm" withHexagon={false} />
              </motion.div>
              <div>
                <p className="text-lg font-black tracking-tight leading-none text-slate-900 dark:text-white">
                  Sell<span className="text-blue-500">Spot</span>
                </p>
                <p className="text-[10px] font-bold text-slate-400 mt-1">
                  Executive Command Center
                </p>
              </div>
            </div>

            <nav className="mt-6 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'text-blue-600 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="adminActiveSidebarPill"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/20 to-indigo-600/15 border border-blue-500/40 shadow-sm"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-4 w-4 shrink-0 ${
                        isActive ? 'text-blue-600 dark:text-amber-400' : 'text-slate-400'
                      }`}
                    />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:block mt-8 pt-4 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] px-3 py-2.5 text-xs">
              <ShieldCheck className="h-4 w-4 text-amber-500 shrink-0" />
              <div>
                <p className="font-extrabold text-slate-800 dark:text-slate-200">
                  Admin Control: Superuser
                </p>
                <p className="flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  Live System Normal
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN COMMAND WORKSPACE */}
        <main className="flex-1 p-5 sm:p-8">
          {/* Top Command Header Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Executive Command Center
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Platform Overview & Live Moderation • Monitoring{' '}
                <strong className="text-slate-800 dark:text-slate-200">48,500+</strong> active sellers across Vijayawada, Hyderabad & Bengaluru
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0F172A] px-3 py-2 text-xs font-bold">
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                <span>Vijayawada HQ • India</span>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ads, sellers..."
                  className="w-44 sm:w-56 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0F172A] pl-8 pr-3 py-2 text-xs focus:border-blue-500 focus:outline-none transition-all"
                />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0F172A] px-3 py-2 text-xs font-bold">
                <Calendar className="h-3.5 w-3.5 text-blue-500" />
                <span>Live Feed • Today</span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setBroadcastOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-600/25 hover:brightness-110 transition-all cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Broadcast Announcement
              </motion.button>
            </div>
          </div>

          {/* Collapsible Instant Broadcast Composer */}
          <AnimatePresence>
            {broadcastOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleBroadcastSubmit}
                className="mt-6 overflow-hidden rounded-2xl border border-amber-400/50 bg-amber-400/10 p-4 sm:p-5 grid gap-3 sm:grid-cols-12 items-end"
              >
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-extrabold uppercase text-amber-600 dark:text-amber-400 mb-1">
                    Alert Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    placeholder="e.g., Weekend Zero-Fee Boost!"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B1221] px-3.5 py-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className="block text-[11px] font-extrabold uppercase text-amber-600 dark:text-amber-400 mb-1">
                    Broadcast Message
                  </label>
                  <input
                    type="text"
                    required
                    value={broadcastBody}
                    onChange={(e) => setBroadcastBody(e.target.value)}
                    placeholder="Get 2x top carousel spotlight placement across AP & Telangana..."
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B1221] px-3.5 py-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold text-slate-950 hover:brightness-110 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Alert
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* 4 STAGGERED KPI CARDS */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
          >
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-blue-500/40 bg-gradient-to-br from-blue-600/10 to-transparent dark:bg-[#0D1528] p-5 shadow-lg shadow-blue-950/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Platform GMV</span>
                <IndianRupee className="h-4 w-4 text-blue-500" />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">
                    <AnimatedNumber value={totalCatalogValue} prefix="₹" />
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    +18.4% this month
                  </p>
                </div>
                <TrendingUp className="h-7 w-7 text-blue-500" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-sky-400/40 bg-gradient-to-br from-sky-500/10 to-transparent dark:bg-[#0D1528] p-5 shadow-lg shadow-sky-950/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Active Listings</span>
                <Package className="h-4 w-4 text-sky-500" />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">
                    <AnimatedNumber value={listings.length} suffix=" Live" />
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {verifiedCount} verified ads
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full border-4 border-sky-400 border-t-transparent animate-spin" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-amber-400/50 bg-gradient-to-br from-amber-400/15 to-transparent dark:bg-[#0D1528] p-5 shadow-lg shadow-amber-950/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Memberships & Revenue</span>
                <Sparkles className="h-4 w-4 text-amber-500" />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-amber-600 dark:text-amber-400">
                    <AnimatedNumber value={totalSubscriptionMRR} prefix="₹" />
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {featuredCount} active spotlight ads
                  </p>
                </div>
                <Crown className="h-8 w-8 text-amber-500" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-amber-400/30 bg-slate-50/80 dark:bg-[#0D1528] p-5 shadow-lg"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Buyer Offers & Flags</span>
                <MessageSquare className="h-4 w-4 text-amber-500" />
              </div>
              <div className="mt-3">
                <p className="text-2xl font-black text-slate-900 dark:text-white">
                  <AnimatedNumber value={inquiries.length} suffix=" Active" />
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {reports.length} flagged reports • 89.2% response
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* SECTION: MEMBERSHIPS & REVENUE ANALYTICS */}
          {(activeSection === 'overview' || activeSection === 'memberships') && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-amber-400/30 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
                    <Crown className="h-5 w-5 text-amber-500" />
                    Memberships & Subscription Revenue Breakdown
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Live recurring revenue across Seller Passes • Total MRR:{' '}
                    <strong className="text-amber-600 dark:text-amber-400">
                      ₹{totalSubscriptionMRR.toLocaleString('en-IN')}
                    </strong>
                  </p>
                </div>
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3.5 py-2 text-xs font-extrabold text-amber-600 dark:text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-colors"
                >
                  <span>Preview Live Pricing Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {tiers.map((tier) => {
                  const tierRevenue = tier.price * tier.subscribers;
                  const sharePct = Math.round((tierRevenue / totalSubscriptionMRR) * 100);

                  return (
                    <div
                      key={tier.id}
                      className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#091020] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className={`rounded-lg border px-2.5 py-1 text-xs font-extrabold ${tier.badgeColor}`}>
                            {tier.name}
                          </span>
                          <span className="text-xs font-black text-slate-900 dark:text-white">
                            ₹{tier.price}/mo
                          </span>
                        </div>
                        <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                          ₹{tierRevenue.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {tier.subscribers.toLocaleString('en-IN')} active subscribers • {tier.adsQuota}
                        </p>
                      </div>

                      <div className="mt-4">
                        <div className="flex justify-between text-[11px] font-bold mb-1">
                          <span className="text-slate-400">Revenue Share</span>
                          <span className="text-blue-500">{sharePct}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <div
                            style={{ width: `${sharePct}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-amber-400"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SECTION: TREND CHART & REGIONAL HEATMAP */}
          {(activeSection === 'overview' || activeSection === 'analytics') && (
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-extrabold">
                    Platform Activity & Revenue Trend
                  </h2>
                  <div className="flex items-center gap-4 text-[11px] font-bold">
                    <span className="flex items-center gap-1.5 text-blue-500">
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                      GMV
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-500">
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      Listings
                    </span>
                  </div>
                </div>

                <div className="relative h-48 w-full pt-2">
                  <svg viewBox="0 0 600 160" className="h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="gmvArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="listArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {[25, 65, 105, 145].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="600"
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.08"
                        strokeDasharray="4 4"
                      />
                    ))}

                    <path
                      d="M 0 130 Q 65 95, 120 110 T 240 82 T 360 90 T 480 55 T 600 18 L 600 150 L 0 150 Z"
                      fill="url(#gmvArea)"
                    />
                    <path
                      d="M 0 130 Q 65 95, 120 110 T 240 82 T 360 90 T 480 55 T 600 18"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <path
                      d="M 0 140 Q 70 115, 130 125 T 250 105 T 370 112 T 490 82 T 600 58 L 600 150 L 0 150 Z"
                      fill="url(#listArea)"
                    />
                    <path
                      d="M 0 140 Q 70 115, 130 125 T 250 105 T 370 112 T 490 82 T 600 58"
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="mt-2 flex justify-between text-[10px] font-bold text-slate-400">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(
                      (m) => (
                        <span key={m}>{m}</span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold">Regional Activity Heatmap</h2>
                  <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-500">
                    South India Hub
                  </span>
                </div>

                <div className="relative my-3 h-36 rounded-xl border border-blue-500/20 bg-[#080E1D] overflow-hidden flex items-center justify-between px-4">
                  <div className="space-y-2 z-10">
                    <p className="text-[11px] font-bold text-slate-400">Top Regions:</p>
                    {REGIONAL_STATS.map((r) => (
                      <div key={r.rank} className="text-xs">
                        <span className="font-extrabold text-slate-200">
                          {r.rank}. {r.region.split(' ')[0]}
                        </span>{' '}
                        <span className="font-bold text-amber-400">({r.share}%)</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative h-32 w-36 shrink-0">
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      <path
                        d="M 20 15 L 95 20 L 82 55 L 62 95 L 48 112 L 35 88 L 18 45 Z"
                        fill="#1D4ED8"
                        fillOpacity="0.3"
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                      />
                    </svg>
                    {REGIONAL_STATS.map((r) => (
                      <div
                        key={r.rank}
                        style={{ top: r.coords.top, left: r.coords.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <span className="relative block h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_12px_#FBBF24]" />
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-slate-400">
                  Live GPS search density updated every 60 seconds
                </p>
              </motion.div>
            </div>
          )}

          {/* SECTION: SELLER ACCOUNTS & KYC VERIFICATION */}
          {(activeSection === 'sellers' || activeSection === 'kyc') && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold">
                  {activeSection === 'kyc'
                    ? 'Seller KYC Identity Verification'
                    : `Registered Seller Accounts (${filteredSellers.length})`}
                </h2>
                <span className="text-xs text-slate-400">Instant Pass & Trust Controls</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-white/10 text-[11px] uppercase text-slate-400">
                    <tr>
                      <th className="pb-3 pr-4">Seller</th>
                      <th className="pb-3 px-3">Location</th>
                      <th className="pb-3 px-3">Membership Plan</th>
                      <th className="pb-3 px-3">KYC Status</th>
                      <th className="pb-3 pl-3 text-right">Admin Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/5">
                    {filteredSellers.map((seller) => (
                      <tr key={seller.id} className="hover:bg-white/60 dark:hover:bg-white/[0.02]">
                        <td className="py-3.5 pr-4">
                          <p className="font-extrabold text-slate-900 dark:text-white">{seller.name}</p>
                          <p className="text-[11px] text-slate-400">{seller.email}</p>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 dark:text-slate-300">{seller.city}</td>
                        <td className="py-3.5 px-3">
                          <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
                            {seller.plan}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              seller.kyc === 'Verified'
                                ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
                                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {seller.kyc}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 text-right space-x-2">
                          {seller.kyc !== 'Verified' && (
                            <button
                              type="button"
                              onClick={() => handleVerifySeller(seller.id)}
                              className="rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-blue-500 cursor-pointer"
                            >
                              Approve KYC
                            </button>
                          )}
                          {seller.planTier !== 'Pro' && (
                            <button
                              type="button"
                              onClick={() => handleUpgradeSeller(seller.id)}
                              className="rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400 hover:bg-amber-400 hover:text-slate-950 cursor-pointer"
                            >
                              Grant Pro Pass
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* SECTION: SYSTEM BROADCASTS */}
          {activeSection === 'broadcasts' && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold">System Broadcast History</h2>
                <button
                  type="button"
                  onClick={() => setBroadcastOpen(true)}
                  className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 cursor-pointer"
                >
                  + New Broadcast
                </button>
              </div>
              <div className="space-y-3">
                {broadcastHistory.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#091020] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">{b.title}</p>
                      <span className="text-[11px] text-slate-400">{b.time}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{b.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SECTION: RECENT LISTINGS MODERATION QUEUE & FLAGGED REPORTS */}
          {(activeSection === 'overview' || activeSection === 'moderation') && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0D1528] p-5 sm:p-6"
            >
              {reports.length > 0 && (
                <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
                  <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-500 mb-2">
                    <Flag className="h-4 w-4" />
                    Flagged Buyer Reports ({reports.length})
                  </h3>
                  <div className="space-y-2">
                    {reports.map((rep) => (
                      <div
                        key={rep.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-[#091020] px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <span className="font-extrabold text-slate-900 dark:text-white">
                            {rep.listingTitle}
                          </span>{' '}
                          <span className="text-rose-500 font-bold">• {rep.reason}</span>
                          {rep.details && (
                            <p className="text-[11px] text-slate-400 mt-0.5">{rep.details}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            deleteListing(rep.listingId);
                            showToast?.('Flagged ad removed from marketplace', 'error');
                          }}
                          className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-rose-500 cursor-pointer"
                        >
                          Remove Ad
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold">
                  Recent Listings Moderation Queue ({filteredListings.length})
                </h2>
                <span className="text-xs text-slate-400">
                  Signed in as {user?.name || 'Admin'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-white/10 text-[11px] uppercase text-slate-400">
                    <tr>
                      <th className="pb-3 pr-4">Listing Details</th>
                      <th className="pb-3 px-3">Seller</th>
                      <th className="pb-3 px-3">Price</th>
                      <th className="pb-3 px-3">Status</th>
                      <th className="pb-3 pl-3 text-right">Moderation Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/5">
                    <AnimatePresence initial={false}>
                      {filteredListings.map((item) => (
                        <motion.tr
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                          className="hover:bg-white/60 dark:hover:bg-white/[0.02]"
                        >
                          <td className="py-3.5 pr-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-11 w-14 rounded-xl object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <Link
                                  to={`/product/${item.id}`}
                                  className="block truncate max-w-[220px] font-extrabold text-slate-900 dark:text-white hover:text-blue-500"
                                >
                                  {item.title}
                                </Link>
                                <p className="text-[11px] text-slate-400 truncate max-w-[220px]">
                                  {item.location}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-slate-700 dark:text-slate-300">
                            {item.sellerName || 'Verified Seller'}
                          </td>
                          <td className="py-3.5 px-3 font-extrabold text-blue-600 dark:text-amber-400">
                            ₹{Number(item.price).toLocaleString('en-IN')}
                          </td>
                          <td className="py-3.5 px-3">
                            <div className="flex flex-wrap gap-1.5">
                              {item.verified && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Verified
                                </span>
                              )}
                              {item.featured && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                                  <Star className="h-3 w-3" />
                                  Featured
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 pl-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleVerified(item.id)}
                                title="Toggle Verified Badge"
                                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                                  item.verified
                                    ? 'border-blue-500 bg-blue-600 text-white'
                                    : 'border-slate-200 dark:border-white/15 text-slate-500 hover:border-blue-500'
                                }`}
                              >
                                Verify
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleFeatured(item.id)}
                                title="Toggle Spotlight Featured"
                                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                                  item.featured
                                    ? 'border-amber-400 bg-amber-400 text-slate-950'
                                    : 'border-slate-200 dark:border-white/15 text-slate-500 hover:border-amber-400'
                                }`}
                              >
                                Feature
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteListing(item.id)}
                                title="Delete Listing"
                                className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-500 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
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
        </main>
      </motion.div>
    </div>
  );
}
