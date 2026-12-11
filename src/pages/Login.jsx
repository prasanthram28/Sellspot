import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  MapPin,
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  X,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';
import SellSpotLogo from '../components/SellSpotLogo';

const RADAR_DEAL_PINS = [
  {
    area: 'Benz Circle',
    price: '₹58,500',
    position: 'top-8 left-4 sm:left-6',
    accent: 'border-blue-400/40 text-blue-300',
    pinColor: 'text-blue-400',
    delay: 0.2,
  },
  {
    area: 'Kaza, Mangalagiri',
    price: '₹4,65,000',
    position: 'top-14 right-4 sm:right-6',
    accent: 'border-amber-400/45 text-amber-300',
    pinColor: 'text-amber-400',
    delay: 0.9,
  },
  {
    area: 'Gachibowli',
    price: '₹44,000',
    position: 'bottom-12 left-4 sm:left-6',
    accent: 'border-amber-400/40 text-amber-300',
    pinColor: 'text-amber-400',
    delay: 1.5,
  },
  {
    area: 'Pre-Owned Deals',
    price: 'Verified',
    position: 'bottom-14 right-4 sm:right-6',
    accent: 'border-blue-400/40 text-blue-300',
    pinColor: 'text-blue-400',
    isBadge: true,
    delay: 2.1,
  },
];

const SAVED_GOOGLE_ACCOUNTS = [
  {
    name: 'Prasanth Rama',
    email: 'prasanthrama11@gmail.com',
    avatarBg: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'Karthik Varma',
    email: 'karthik.varma@gmail.com',
    avatarBg: 'from-amber-500 to-orange-600',
  },
];

const CUSTOM_USERS_KEY = 'sellspot_registered_emails';

function getStoredEmailUsers() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

export default function Login() {
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  // Google Account Chooser Modal state
  const [googlePickerOpen, setGooglePickerOpen] = useState(false);
  const [customGmail, setCustomGmail] = useState('');

  const auth = useAuth();
  const { showToast } = useListings();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/';

  const completeAccountSession = (name, accountEmail, provider = 'Email') => {
    const cleanEmail = accountEmail.trim().toLowerCase();
    const sessionUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      role: cleanEmail === 'admin@sellspot.com' ? 'admin' : 'member',
      provider,
      freeAdsRemaining: 2,
      membership: null,
    };

    try {
      localStorage.setItem('sellspot_user', JSON.stringify(sessionUser));
    } catch {
      // Ignore storage limits
    }

    if (typeof auth.register === 'function') {
      auth.register(sessionUser.name, sessionUser.email, password || 'google-oauth');
    } else if (typeof auth.loginWithEmail === 'function') {
      auth.loginWithEmail(sessionUser);
    } else {
      auth.login('karthik@demo.com', '123456');
      localStorage.setItem('sellspot_user', JSON.stringify(sessionUser));
      window.location.href = redirectTo;
      return;
    }

    showToast?.(`Signed in as ${sessionUser.name} (${provider})`);
    navigate(sessionUser.role === 'admin' ? '/admin' : redirectTo);
  };

  const handleGoogleAccountSelect = (googleAcc) => {
    const stored = getStoredEmailUsers();
    if (!stored.some((u) => u.email === googleAcc.email.toLowerCase())) {
      localStorage.setItem(
        CUSTOM_USERS_KEY,
        JSON.stringify([{ name: googleAcc.name, email: googleAcc.email.toLowerCase(), provider: 'Google' }, ...stored])
      );
    }
    setGooglePickerOpen(false);
    completeAccountSession(googleAcc.name, googleAcc.email, 'Google');
  };

  const handleCustomGoogleSubmit = (e) => {
    e.preventDefault();
    const clean = customGmail.trim().toLowerCase();
    if (!clean.includes('@')) return;
    const derivedName = clean
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    handleGoogleAccountSelect({ name: derivedName, email: clean });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    // 1. Check built-in AuthContext credentials (demo/admin)
    const builtInResult = auth.login(cleanEmail, password);
    if (builtInResult?.success) {
      showToast?.('Signed in successfully!');
      navigate(builtInResult.role === 'admin' ? '/admin' : redirectTo);
      return;
    }

    const storedUsers = getStoredEmailUsers();

    // 2. Create New Account Mode
    if (authMode === 'signup') {
      if (password.length < 4) {
        setError('Please create a password with at least 4 characters.');
        return;
      }
      const derivedName =
        fullName.trim() ||
        cleanEmail
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

      const newAccount = {
        id: `usr-${Date.now()}`,
        name: derivedName,
        email: cleanEmail,
        password,
      };
      localStorage.setItem(
        CUSTOM_USERS_KEY,
        JSON.stringify([newAccount, ...storedUsers.filter((u) => u.email !== cleanEmail)])
      );
      completeAccountSession(derivedName, cleanEmail, 'Email');
      return;
    }

    // 3. Sign-In Mode
    const matched = storedUsers.find((u) => u.email === cleanEmail);
    if (matched) {
      if (matched.password && matched.password !== password) {
        setError('Incorrect password for this account.');
        return;
      }
      completeAccountSession(matched.name, matched.email, 'Email');
      return;
    }

    // Auto-create account if signing in with a brand-new personal email
    const autoName = cleanEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    const created = { id: `usr-${Date.now()}`, name: autoName, email: cleanEmail, password };
    localStorage.setItem(CUSTOM_USERS_KEY, JSON.stringify([created, ...storedUsers]));
    completeAccountSession(autoName, cleanEmail, 'Email');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 pt-6 pb-12 overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0B1221] shadow-2xl lg:grid-cols-12"
      >
        {/* LEFT PANEL: Live Sonar Radar */}
        <div className="relative hidden lg:flex lg:col-span-6 flex-col justify-between bg-gradient-to-br from-[#0D1A3A] via-[#091229] to-[#060A16] p-8 text-white overflow-hidden">
          <div className="relative z-20 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Marketplace
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-[11px] font-extrabold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              2 Free Posts Included
            </span>
          </div>

          <div className="relative my-auto flex h-[340px] w-full items-center justify-center">
            <div className="pointer-events-none absolute h-80 w-80 rounded-full border border-blue-400/15" />
            <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-blue-400/30" />
            <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-blue-400/25" />

            {[0, 1, 2].map((ring) => (
              <motion.span
                key={ring}
                initial={{ scale: 0.35, opacity: 0.7 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 3.6, repeat: Infinity, delay: ring * 1.2, ease: 'easeOut' }}
                className="pointer-events-none absolute h-36 w-36 rounded-full border border-blue-400/45 bg-blue-500/5"
              />
            ))}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-76 w-76 rounded-full bg-[conic-gradient(from_0deg,rgba(59,130,246,0.28),rgba(251,191,36,0.12)_20%,transparent_40%)]"
            />

            {RADAR_DEAL_PINS.map((pin) => (
              <motion.div
                key={pin.area}
                animate={{ y: [-3, 3, -3], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3.4, repeat: Infinity, delay: pin.delay, ease: 'easeInOut' }}
                className={`absolute z-20 flex items-center gap-2.5 rounded-xl border bg-[#0C162F]/90 px-3 py-2 backdrop-blur-md shadow-xl ${pin.position} ${pin.accent}`}
              >
                {pin.isBadge ? (
                  <BadgeCheck className={`h-4 w-4 shrink-0 ${pin.pinColor}`} />
                ) : (
                  <MapPin className={`h-4 w-4 shrink-0 ${pin.pinColor}`} />
                )}
                <div className="leading-tight">
                  <p className="text-[10px] font-medium text-slate-300">{pin.area}</p>
                  <p className="text-xs font-extrabold">{pin.price}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex items-center justify-center rounded-3xl p-2 bg-blue-500/10 backdrop-blur-sm"
            >
              <div className="pointer-events-none absolute inset-0 rounded-full bg-amber-400/20 blur-xl" />
              <SellSpotLogo size="lg" />
            </motion.div>
          </div>

          <div className="relative z-20 text-center">
            <h2 className="text-3xl font-black tracking-tight">
              Sell<span className="text-blue-400">Spot</span>
            </h2>
            <p className="text-sm font-extrabold text-amber-400 mt-0.5">India Marketplace</p>
            <p className="mt-3 mx-auto max-w-xs text-xs text-slate-300 leading-relaxed">
              Buy and sell pre-owned cars, phones, bikes & home essentials directly in your neighborhood.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL: Google OAuth Picker + Create Account / Sign In */}
        <div className="lg:col-span-6 flex flex-col justify-center p-7 sm:p-11">
          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#0F182C]/80 p-6 sm:p-8 shadow-inner">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
              <SellSpotLogo size="md" />
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Sell<span className="text-blue-500">Spot</span>
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                  Instant Account Setup
                </p>
              </div>
            </div>

            {/* One-Click Continue with Google Account Button */}
            <button
              type="button"
              onClick={() => setGooglePickerOpen(true)}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 dark:border-white/20 bg-white dark:bg-[#141F38] py-3 px-4 text-sm font-extrabold text-slate-800 dark:text-white shadow-sm hover:border-blue-500 hover:shadow-md transition-all cursor-pointer"
            >
              {/* Google G SVG */}
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.91 0 10.44s.37 2.97 1.02 4.26l4.01-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
                />
              </svg>
              <span>Continue with Google Account</span>
            </button>

            <div className="my-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              <span>or use email</span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Sign In vs Create Account Tabs */}
            <div className="grid grid-cols-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B1221] p-1 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setError('');
                }}
                className={`rounded-lg py-2 transition-all cursor-pointer ${
                  authMode === 'signin'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setError('');
                }}
                className={`rounded-lg py-2 transition-all cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-500">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {infoMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 py-2.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{infoMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Prasanth Rama"
                      className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#141F38] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#141F38] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#141F38] pl-10 pr-11 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  Keep me signed in
                </label>
                <span className="text-[11px] font-bold text-amber-500">2 Free Ads Included</span>
              </div>

              <button
                type="submit"
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 border border-amber-400/50 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all cursor-pointer"
              >
                {authMode === 'signin' ? 'Sign In to SellSpot' : 'Create Account & Continue'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>

      {/* GOOGLE ACCOUNT CHOOSER MODAL */}
      <AnimatePresence>
        {googlePickerOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-blue-500/30 bg-white dark:bg-[#0E1628] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.91 0 10.44s.37 2.97 1.02 4.26l4.01-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z" />
                  </svg>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Choose a Google Account
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGooglePickerOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Select your Gmail account to automatically create or sign in to your <strong>SellSpot</strong> profile:
              </p>

              <div className="mt-4 space-y-2">
                {SAVED_GOOGLE_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleGoogleAccountSelect(acc)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] p-3 text-left hover:border-blue-500 transition-all cursor-pointer"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${acc.avatarBg} text-sm font-black text-white shrink-0`}
                    >
                      {acc.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                        {acc.name}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {acc.email}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-500 shrink-0" />
                  </button>
                ))}
              </div>

              {/* Use Another Gmail Account */}
              <form onSubmit={handleCustomGoogleSubmit} className="mt-4 border-t border-slate-100 dark:border-white/10 pt-4">
                <label className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                  <PlusCircle className="h-3.5 w-3.5 text-blue-500" />
                  Use your own Gmail address
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={customGmail}
                    onChange={(e) => setCustomGmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-500 cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
