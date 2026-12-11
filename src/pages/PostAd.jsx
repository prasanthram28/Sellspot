import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  ImagePlus,
  X,
  MapPin,
  IndianRupee,
  Tag,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  ClipboardPaste,
  Phone,
  MessageCircle,
  UserCheck,
  Clock,
  Edit3,
  ChevronDown,
} from 'lucide-react';
import { CATEGORIES } from '../data/mockListings';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';

const SELLER_PROFILE_KEY = 'sellspot_seller_contact_profile';

export default function PostAd() {
  const { addListing, selectedCity, showToast } = useListings();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Load saved first-time seller contact profile
  const [sellerProfile, setSellerProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(SELLER_PROFILE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [editingSellerForm, setEditingSellerForm] = useState(!sellerProfile);
  const [sellerHoverOpen, setSellerHoverOpen] = useState(false);

  // Seller Contact Form Fields
  const [sellerFullName, setSellerFullName] = useState(
    sellerProfile?.fullName || user?.name || ''
  );
  const [sellerPhone, setSellerPhone] = useState(sellerProfile?.phone || '');
  const [sellerWhatsApp, setSellerWhatsApp] = useState(sellerProfile?.whatsApp || '');
  const [meetupSpot, setMeetupSpot] = useState(sellerProfile?.meetupSpot || '');
  const [callWindow, setCallWindow] = useState(
    sellerProfile?.callWindow || '10:00 AM – 8:00 PM'
  );

  // Ad Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('mobiles');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('Used • Like New');
  const [location, setLocation] = useState(selectedCity || 'Kaza, Mangalagiri, AP');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleSaveSellerProfile = (e) => {
    e.preventDefault();
    if (!sellerPhone.trim()) {
      showToast?.('Please enter a contact phone number for buyers.', 'error');
      return;
    }
    const profileData = {
      fullName: sellerFullName.trim() || user?.name || 'Verified Seller',
      phone: sellerPhone.trim(),
      whatsApp: sellerWhatsApp.trim() || sellerPhone.trim(),
      meetupSpot: meetupSpot.trim() || selectedCity,
      callWindow,
    };
    localStorage.setItem(SELLER_PROFILE_KEY, JSON.stringify(profileData));
    setSellerProfile(profileData);
    setEditingSellerForm(false);
    showToast?.('Seller contact details saved! Hover over your badge anytime to preview.');
  };

  const processImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast?.('Please select or paste a valid image file (PNG, JPG, WEBP).', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast?.('Image must be smaller than 5 MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
      showToast?.('Product photo attached!');
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            processImageFile(blob);
          }
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processImageFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!sellerProfile) {
      showToast?.('Please complete your Seller Contact Details first so buyers can reach you.', 'error');
      setEditingSellerForm(true);
      return;
    }

    if (!imagePreview) {
      showToast?.('Please upload, drag, or paste a product image first.', 'error');
      return;
    }

    addListing({
      title: title.trim(),
      category,
      price: Number(price),
      condition,
      location: location.trim() || selectedCity,
      description: description.trim(),
      image: imagePreview,
      sellerName: sellerProfile.fullName,
      sellerPhone: sellerProfile.phone,
      sellerWhatsApp: sellerProfile.whatsApp,
      meetupSpot: sellerProfile.meetupSpot,
      callWindow: sellerProfile.callWindow,
    });

    navigate(`/category/${category}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-4 pb-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline mb-5"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Link>

      {/* STEP 1: FIRST-TIME SELLER CONTACT DETAILS FORM OR HOVER-REVEAL CARD */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 rounded-3xl border border-amber-400/40 bg-white dark:bg-[#0E1628] p-5 sm:p-6 shadow-xl"
      >
        {editingSellerForm || !sellerProfile ? (
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3.5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-0.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
                  <UserCheck className="h-3.5 w-3.5" />
                  Step 1 • First-Time Seller Verification
                </span>
                <h2 className="mt-1.5 text-lg font-black text-slate-900 dark:text-white">
                  Complete Your Seller Contact Card
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fill this once so interested OLX buyers can call, WhatsApp, or meet you safely.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveSellerProfile} className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  Seller Display Name *
                </label>
                <input
                  type="text"
                  required
                  value={sellerFullName}
                  onChange={(e) => setSellerFullName(e.target.value)}
                  placeholder="e.g., Prasanth Rama"
                  className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-2.5 text-xs font-bold text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  Mobile Number (For Calls) *
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3 py-2.5">
                  <Phone className="h-3.5 w-3.5 text-blue-500 mr-2 shrink-0" />
                  <input
                    type="tel"
                    required
                    value={sellerPhone}
                    onChange={(e) => setSellerPhone(e.target.value)}
                    placeholder="+91 98480 12345"
                    className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  WhatsApp Number
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3 py-2.5">
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500 mr-2 shrink-0" />
                  <input
                    type="tel"
                    value={sellerWhatsApp}
                    onChange={(e) => setSellerWhatsApp(e.target.value)}
                    placeholder="Same as mobile if blank"
                    className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  Preferred Public Meetup Landmark *
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3 py-2.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-500 mr-2 shrink-0" />
                  <input
                    type="text"
                    required
                    value={meetupSpot}
                    onChange={(e) => setMeetupSpot(e.target.value)}
                    placeholder="e.g., Benz Circle / PVP Mall Entrance"
                    className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span>Best Call Window:</span>
                  <select
                    value={callWindow}
                    onChange={(e) => setCallWindow(e.target.value)}
                    className="rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#131C31] px-2.5 py-1 text-xs font-bold text-slate-800 dark:text-white"
                  >
                    <option>9:00 AM – 9:00 PM</option>
                    <option>10:00 AM – 8:00 PM</option>
                    <option>Weekends & Evenings Only</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-md hover:brightness-110 transition-all cursor-pointer"
                >
                  Save Seller Contact Details
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* HOVER-REVEAL SELLER CONTACT BADGE */
          <div
            onMouseEnter={() => setSellerHoverOpen(true)}
            onMouseLeave={() => setSellerHoverOpen(false)}
            className="relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-base font-black text-white shadow">
                  {sellerProfile.fullName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Seller Contact Card: {sellerProfile.fullName}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-blue-600 dark:text-blue-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Hover to Preview Buyer View
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Move cursor here to reveal phone, WhatsApp & meetup landmark
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSellerForm(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#131C31] px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5 text-amber-500" />
                  Edit Details
                </button>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    sellerHoverOpen ? 'rotate-180 text-blue-500' : ''
                  }`}
                />
              </div>
            </div>

            {/* Smooth Hover-Revealed Contact Details Drawer */}
            <AnimatePresence>
              {sellerHoverOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 grid gap-3 sm:grid-cols-3 rounded-2xl border border-blue-500/25 bg-slate-50 dark:bg-[#131C31] p-4 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500 shrink-0">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">Direct Call</p>
                        <p className="font-extrabold text-slate-900 dark:text-white">
                          {sellerProfile.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 shrink-0">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400">WhatsApp Chat</p>
                        <p className="font-extrabold text-slate-900 dark:text-white">
                          {sellerProfile.whatsApp}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500 shrink-0">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-slate-400">
                          Meetup ({sellerProfile.callWindow})
                        </p>
                        <p className="truncate font-extrabold text-slate-900 dark:text-white">
                          {sellerProfile.meetupSpot}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* STEP 2: POST SECOND-HAND AD STUDIO */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-[#0E1628] p-6 sm:p-10 shadow-2xl"
      >
        <div className="border-b border-slate-100 dark:border-white/10 pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-500/25 px-3 py-1 text-xs font-extrabold text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5" />
            Step 2 • Post Pre-Owned Item
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Sell Your Item on SellSpot
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Choose a category so buyers find your ad immediately, and upload or press{' '}
            <kbd className="rounded bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[11px] font-bold">
              Ctrl + V
            </kbd>{' '}
            to paste a product photo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-6">
          {/* Category Pills + Dropdown Selector */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Select Category (Your Photo Will Appear Under This Category) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                      selected
                        ? 'border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131C31] text-slate-700 dark:text-slate-300 hover:border-blue-500/50'
                    }`}
                  >
                    <Tag className="h-3.5 w-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Image Upload / Drag & Drop / Clipboard Paste */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Product Photo *
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => processImageFile(e.target.files?.[0])}
              className="hidden"
            />

            {imagePreview ? (
              <div className="relative overflow-hidden rounded-2xl border-2 border-blue-500/40 bg-slate-100 dark:bg-[#131C31]">
                <img
                  src={imagePreview}
                  alt="Uploaded product preview"
                  className="h-72 sm:h-80 w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Will post under #{category}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-blue-600 transition-colors cursor-pointer"
                    >
                      Replace Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setImagePreview('')}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-600/90 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-all cursor-pointer ${
                  isDragging
                    ? 'border-amber-400 bg-amber-400/10 scale-[1.01]'
                    : 'border-slate-300 dark:border-blue-500/35 bg-slate-50/80 dark:bg-[#131C31] hover:border-blue-500 hover:bg-blue-500/5'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-600 dark:text-blue-400 mb-3">
                  <UploadCloud className="h-7 w-7" />
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Click to choose a photo or drag & drop here
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <ClipboardPaste className="h-3.5 w-3.5 text-amber-500" />
                  Or press <strong>Ctrl + V</strong> anywhere to paste a copied image (Max 5 MB)
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-600/25">
                  <ImagePlus className="h-4 w-4" />
                  Browse Device Photos
                </span>
              </div>
            )}
          </div>

          {/* Ad Title */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Second-Hand Item Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Used OnePlus 11 5G 16GB/256GB (1 Year Old, Bill & Box)"
              className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Usage Condition, Price & Location */}
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Usage Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-3 text-xs font-bold text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none cursor-pointer"
              >
                {[
                  'Used • Like New',
                  'Used • 6 Months',
                  'Used • 1 Year',
                  'Used • 2+ Years',
                  'Pre-Owned • Good',
                ].map((cond) => (
                  <option key={cond} value={cond} className="bg-white dark:bg-[#0E1628]">
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Asking Price (₹) *
              </label>
              <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-3">
                <IndianRupee className="h-4 w-4 text-amber-500 mr-1 shrink-0" />
                <input
                  type="number"
                  required
                  min="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="24500"
                  className="w-full bg-transparent text-sm font-extrabold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                City / Neighborhood *
              </label>
              <div className="flex items-center rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] px-3.5 py-3">
                <MapPin className="h-4 w-4 text-amber-500 mr-1.5 shrink-0" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Benz Circle, Vijayawada"
                  className="w-full bg-transparent text-xs font-semibold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Item Age, Condition & Accessories *
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mention how old the item is, any minor wear & tear, included charger/bill/box, and reason for selling..."
              className="w-full rounded-xl border border-slate-300 dark:border-blue-500/30 bg-slate-50 dark:bg-[#131C31] p-4 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-600/30 hover:brightness-110 transition-all cursor-pointer"
          >
            Publish Ad in #{category.toUpperCase()} Now
          </button>
        </form>
      </motion.div>
    </div>
  );
}
