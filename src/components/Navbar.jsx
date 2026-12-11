import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SellSpotLogo from './SellSpotLogo';
import {
  Search,
  Mic,
  MapPin,
  Sun,
  Moon,
  Plus,
  User,
  LogOut,
  ShieldCheck,
  X,
  Heart,
  LocateFixed,
  Loader2,
  Bell,
  Crown,
  CheckCheck,
  Sparkles,
  ChevronDown,
  Navigation,
  Package,
  Menu,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';
import VoiceSearchModal from './VoiceSearchModal';

const POPULAR_LOCATIONS = [
  { area: 'Kaza, Mangalagiri', state: 'Andhra Pradesh' },
  { area: 'Benz Circle, Vijayawada', state: 'Andhra Pradesh' },
  { area: 'Tadepalli, Vijayawada', state: 'Andhra Pradesh' },
  { area: 'Labbipet, Vijayawada', state: 'Andhra Pradesh' },
  { area: 'Gachibowli, Hyderabad', state: 'Telangana' },
  { area: 'Madhapur, Hyderabad', state: 'Telangana' },
  { area: 'Banjara Hills, Hyderabad', state: 'Telangana' },
  { area: 'Koramangala, Bengaluru', state: 'Karnataka' },
  { area: 'Adyar, Chennai', state: 'Tamil Nadu' },
];

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();
  const { user, logout, isAdmin } = useAuth();
  const {
    searchQuery,
    setSearchQuery,
    selectedCity,
    setSelectedCity,
    detectLiveLocation,
    detectingLocation,
    wishlist,
    setWishlistOpen,
    notifications,
    markAllNotificationsRead,
    showToast,
  } = useListings();

  const [voiceOpen, setVoiceOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [notifHovered, setNotifHovered] = useState(false);
  const [profileHovered, setProfileHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const locationRef = useRef(null);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Reset hover states cleanly whenever auth user changes (e.g., right after login)
  useEffect(() => {
    setProfileHovered(false);
    setLocationOpen(false);
    setNotifHovered(false);
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCustomCitySubmit = (e) => {
    e.preventDefault();
    if (!customCity.trim()) return;
    const formatted = customCity.trim();
    setSelectedCity(formatted);
    showToast?.(`Location set to ${formatted}`);
    setCustomCity('');
    setLocationOpen(false);
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const handleVoiceResult = (spokenText) => {
    setSearchQuery(spokenText);
    navigate('/');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-white/95 dark:bg-[#0C1322]/95 px-3 sm:px-5 shadow-xl shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-xl">
          {/* SellSpot Brand Logo */}
                    {/* SellSpot Brand Logo */}
          <Link
            to="/"
            onClick={() => setSearchQuery('')}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
          >
            <SellSpotLogo size="sm" withHexagon={false} />

            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">
                Sell<span className="text-blue-500">Spot</span>
              </span>
              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500 mt-0.5">
                India Marketplace
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(true);
                }}
                className="flex sm:hidden items-center gap-1 text-[10px] font-bold text-amber-500 mt-0.5 max-w-[135px] truncate cursor-pointer"
              >
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{selectedCity}</span>
              </button>
            </div>
          </Link>


          {/* Hover-Activated Desktop Location Picker */}
          <div
            ref={locationRef}
            onMouseEnter={() => setLocationOpen(true)}
            onMouseLeave={() => setLocationOpen(false)}
            className="relative hidden xl:block"
          >
            <button
              type="button"
              onClick={() => setLocationOpen((prev) => !prev)}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-blue-500/25 bg-slate-100/90 dark:bg-[#131C31] px-3.5 py-2 text-left hover:border-blue-500 transition-all cursor-pointer"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-500">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="max-w-[165px]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none">
                  Your Location
                </p>
                <p className="truncate text-xs font-extrabold text-slate-800 dark:text-white mt-0.5">
                  {selectedCity}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                  locationOpen ? 'rotate-180 text-blue-500' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {locationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 pt-2.5 w-84 z-50"
                >
                  <div className="rounded-2xl border border-slate-200 dark:border-blue-500/30 bg-white dark:bg-[#0E1628] p-4 shadow-2xl">
                    <button
                      type="button"
                      onClick={() => {
                        detectLiveLocation(false);
                        setLocationOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600/15 to-indigo-600/15 border border-blue-500/30 p-3 text-left hover:from-blue-600 hover:to-indigo-600 group transition-all cursor-pointer"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white group-hover:bg-white group-hover:text-blue-600 transition-colors">
                        {detectingLocation ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Navigation className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-blue-600 dark:text-blue-400 group-hover:text-white">
                          Use Current Exact Location
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 group-hover:text-blue-100">
                          Auto-detect neighborhood via GPS
                        </p>
                      </div>
                    </button>

                    {/* Custom City / Area Input */}
                    <form onSubmit={handleCustomCitySubmit} className="mt-3 flex gap-1.5">
                      <input
                        type="text"
                        value={customCity}
                        onChange={(e) => setCustomCity(e.target.value)}
                        placeholder="Enter city (e.g., Chennai, Bengaluru)..."
                        className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                      >
                        Set
                      </button>
                    </form>

                    <p className="mt-4 mb-2 px-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Popular Neighborhoods & Cities
                    </p>

                    <div className="max-h-56 overflow-y-auto space-y-1 pr-1">
                      {POPULAR_LOCATIONS.map((loc) => {
                        const fullLabel = `${loc.area}, ${loc.state === 'Andhra Pradesh' ? 'AP' : loc.state}`;
                        const isSelected = selectedCity
                          .toLowerCase()
                          .includes(loc.area.split(',')[0].toLowerCase());

                        return (
                          <button
                            key={loc.area}
                            type="button"
                            onClick={() => {
                              setSelectedCity(fullLabel);
                              setLocationOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-blue-600/15 font-extrabold text-blue-600 dark:text-amber-400'
                                : 'hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                              <span>{loc.area}</span>
                            </span>
                            <span className="text-[10px] text-slate-400">{loc.state}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search + Voice Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 max-w-md items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-100 dark:bg-[#131C31] pl-2.5 sm:pl-3.5 pr-1 sm:pr-1.5 py-1.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
          >
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cars, iPhones, bikes..."
              className="w-full min-w-0 bg-transparent px-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mr-1 rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setVoiceOpen(true)}
              title="Voice Search"
              className="mr-1 flex items-center gap-1 rounded-lg bg-blue-600/15 px-2 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <Mic className="h-4 w-4" />
              <span className="hidden lg:inline">Voice</span>
            </button>
            <button
              type="submit"
              className="hidden sm:flex rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-500 transition-colors shrink-0 cursor-pointer"
            >
              <Search className="h-4 w-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Hover-Activated Notifications Bell */}
            <div
              className="relative hidden sm:block"
              onMouseEnter={() => setNotifHovered(true)}
              onMouseLeave={() => setNotifHovered(false)}
            >
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#131C31] text-slate-700 dark:text-slate-200 hover:border-amber-400/50 transition-all cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-amber-400 text-[10px] font-extrabold text-slate-950">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 pt-2 w-80 sm:w-96 z-50"
                  >
                    <div className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-4 shadow-2xl">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3">
                        <h3 className="text-sm font-extrabold">Notifications</h3>
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="flex items-center gap-1 text-xs font-bold text-blue-500 hover:underline cursor-pointer"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Mark all read
                        </button>
                      </div>
                      <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`rounded-xl p-3 text-xs transition-colors ${
                              n.unread
                                ? 'bg-blue-500/10 border border-blue-500/25'
                                : 'bg-slate-50 dark:bg-white/[0.03]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                              <span>{n.title}</span>
                              <span className="text-[10px] font-normal text-slate-400">{n.time}</span>
                            </div>
                            <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Heart Button */}
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#131C31] text-slate-700 dark:text-slate-200 hover:border-rose-500/40 hover:text-rose-500 transition-all cursor-pointer"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Mode"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#131C31] text-slate-700 dark:text-amber-400 hover:border-blue-500/40 transition-all cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Membership Link */}
            <Link
              to="/membership"
              title="Seller Membership Plans"
              className="hidden md:flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-2.5 text-xs font-extrabold text-amber-600 dark:text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-all"
            >
              <Crown className="h-4 w-4" />
              <span>Pro</span>
            </Link>

            {/* + Sell Button */}
            <Link
              to={user ? '/post-ad' : '/login'}
              state={!user ? { from: '/post-ad' } : undefined}
              className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-blue-600/30 hover:brightness-110 transition-all"
            >
              <Plus className="h-4 w-4 stroke-[2.8]" />
              <span>Sell</span>
            </Link>

            {/* Desktop Hover-Only Profile Card OR Login */}
            <div className="hidden md:block">
              {user ? (
                <div
                  className="relative"
                  onMouseEnter={() => setProfileHovered(true)}
                  onMouseLeave={() => setProfileHovered(false)}
                >
                  <button
                    type="button"
                    onClick={() => setProfileHovered((prev) => !prev)}
                    className="flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm font-bold text-slate-900 dark:text-white hover:border-blue-500 transition-colors cursor-pointer"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-xs font-black text-white">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden lg:inline max-w-[90px] truncate">{user.name}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                        profileHovered ? 'rotate-180 text-blue-500' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 pt-2.5 w-80 z-50"
                      >
                        <div className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-5 shadow-2xl">
                          {/* User Header */}
                          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-white/10 pb-3.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-black text-white shadow">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <p className="truncate text-sm font-extrabold">{user.name}</p>
                                <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-500">
                                  {user.role}
                                </span>
                              </div>
                              <p className="truncate text-xs text-slate-500">{user.email}</p>
                            </div>
                          </div>

                          {/* Current Location & Membership Summary */}
                          <div className="my-3.5 space-y-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] p-3 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Area</span>
                              <span className="font-bold truncate max-w-[160px] text-slate-800 dark:text-slate-200">
                                {selectedCity}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Membership</span>
                              {user.membership ? (
                                <span className="inline-flex items-center gap-1 font-extrabold text-amber-400">
                                  <Sparkles className="h-3.5 w-3.5" />
                                  {user.membership.name} ({user.membership.adsRemaining} left)
                                </span>
                              ) : (
                                <span className="font-bold text-amber-500">Free Explorer</span>
                              )}
                            </div>
                          </div>

                          {/* Rich Navigation Options */}
                          <div className="space-y-1 text-xs font-bold">
                            <Link
                              to="/dashboard"
                              onClick={() => setProfileHovered(false)}
                              className="flex items-center gap-2.5 rounded-xl bg-blue-500/10 px-3 py-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                              <Package className="h-4 w-4" />
                              My Seller Dashboard
                            </Link>

                            <button
                              type="button"
                              onClick={() => {
                                setProfileHovered(false);
                                setWishlistOpen(true);
                              }}
                              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 hover:bg-blue-500/10 hover:text-blue-500 transition-colors cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5">
                                <Heart className="h-4 w-4 text-rose-500" />
                                Saved Wishlist
                              </span>
                              <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] text-rose-500">
                                {wishlist.length}
                              </span>
                            </button>

                            <Link
                              to="/membership"
                              onClick={() => setProfileHovered(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-blue-500/10 hover:text-blue-500 transition-colors"
                            >
                              <Crown className="h-4 w-4 text-amber-400" />
                              {user.membership ? 'Manage Membership Plan' : 'Upgrade to Seller Pro'}
                            </Link>

                            <Link
                              to="/post-ad"
                              onClick={() => setProfileHovered(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-blue-500/10 hover:text-blue-500 transition-colors"
                            >
                              <Plus className="h-4 w-4 text-blue-500" />
                              Post New Ad
                            </Link>

                            <button
                              type="button"
                              onClick={() => {
                                detectLiveLocation(false);
                                setProfileHovered(false);
                              }}
                              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-blue-500/10 hover:text-blue-500 transition-colors cursor-pointer"
                            >
                              <LocateFixed className="h-4 w-4 text-sky-400" />
                              Refresh Live GPS Area
                            </button>

                            {isAdmin && (
                              <Link
                                to="/admin"
                                onClick={() => setProfileHovered(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-amber-400 hover:bg-amber-400/10 transition-colors"
                              >
                                <ShieldCheck className="h-4 w-4" />
                                Admin Control Panel
                              </Link>
                            )}

                            <div className="my-1 border-t border-slate-100 dark:border-white/10" />

                            <button
                              type="button"
                              onClick={() => {
                                setProfileHovered(false);
                                logout();
                                navigate('/');
                              }}
                              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                            >
                              <LogOut className="h-4 w-4" />
                              Sign Out
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#131C31] px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-white hover:border-blue-500 transition-all"
                >
                  <User className="h-4 w-4 text-blue-500" />
                  <span>Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Mobile Menu"
              className="flex xl:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#131C31] text-slate-800 dark:text-white hover:border-blue-500 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[9998] bg-slate-950/70 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-[9999] w-80 max-w-[85vw] overflow-y-auto border-l border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0A0F1D] p-5 shadow-2xl xl:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <SellSpotLogo size="sm" withHexagon={false} />
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Sell<span className="text-blue-500">Spot</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Location Selector inside Mobile Drawer */}
              <div className="mt-4 rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-slate-50 dark:bg-[#11192E] p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Active Location
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                  <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{selectedCity}</span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    detectLiveLocation(false);
                    setMobileMenuOpen(false);
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-extrabold text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  {detectingLocation ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Navigation className="h-3.5 w-3.5" />
                  )}
                  Detect Exact GPS Location
                </button>

                {/* Custom City Input (Mobile) */}
                <form onSubmit={handleCustomCitySubmit} className="mt-2.5 flex gap-1.5">
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder="Enter city (e.g., Chennai, Bengaluru)..."
                    className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-white dark:bg-[#131C31] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                  >
                    Set
                  </button>
                </form>

                <div className="mt-3 max-h-36 overflow-y-auto space-y-1 border-t border-slate-200/70 dark:border-white/10 pt-2.5">
                  {POPULAR_LOCATIONS.map((loc) => {
                    const fullLabel = `${loc.area}, ${loc.state === 'Andhra Pradesh' ? 'AP' : loc.state}`;
                    return (
                      <button
                        key={loc.area}
                        type="button"
                        onClick={() => {
                          setSelectedCity(fullLabel);
                          setMobileMenuOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer"
                      >
                        <span className="truncate">{loc.area}</span>
                        <span className="text-[10px] text-slate-400">{loc.state}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation & Account Actions */}
              <div className="mt-5 space-y-1.5 text-xs font-bold">
                {user ? (
                  <>
                    <div className="mb-3 flex items-center gap-3 rounded-xl bg-blue-500/10 p-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-black text-white">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">{user.email}</p>
                      </div>
                    </div>

                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10"
                    >
                      <Package className="h-4 w-4" />
                      My Seller Dashboard
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-amber-400 hover:bg-amber-400/10"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Admin Control Panel
                      </Link>
                    )}
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-extrabold text-white"
                  >
                    <User className="h-4 w-4" />
                    Sign In / Create Account
                  </Link>
                )}

                <Link
                  to="/membership"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-amber-500 hover:bg-amber-400/10"
                >
                  <Crown className="h-4 w-4" />
                  Pro Seller Membership
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setWishlistOpen(true);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4 text-rose-500" />
                    Saved Wishlist
                  </span>
                  <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] text-rose-500">
                    {wishlist.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 cursor-pointer"
                >
                  {darkMode ? (
                    <>
                      <Sun className="h-4 w-4 text-amber-400" />
                      Switch to Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-blue-500" />
                      Switch to Dark Mode
                    </>
                  )}
                </button>

                {user && (
                  <>
                    <div className="my-2 border-t border-slate-100 dark:border-white/10" />
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <VoiceSearchModal
        isOpen={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        onResult={handleVoiceResult}
      />
    </>
  );
}
