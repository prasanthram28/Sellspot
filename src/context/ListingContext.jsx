import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_LISTINGS } from '../data/mockListings';
import { useAuth } from './AuthContext';

const ListingContext = createContext();

export function ListingProvider({ children }) {
  const { user } = useAuth();
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Kaza, Mangalagiri, AP');
  const [detectingLocation, setDetectingLocation] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('sellspot_wishlist');
      return saved ? JSON.parse(saved) : ['1', '2'];
    } catch {
      return ['1', '2'];
    }
  });

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  }, []);
    

  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      title: 'Price Drop Alert!',
      message: 'iPhone 15 Pro Max in Benz Circle dropped by ₹13,000.',
      time: '12m ago',
      unread: true,
    },
    {
      id: 'n2',
      title: 'Welcome to SellSpot India',
      message: 'First 2 ads are free! Publish your listing anytime.',
      time: '1h ago',
      unread: true,
    },
    {
      id: 'n3',
      title: 'Verified Deal Nearby',
      message: '2022 Hyundai Creta SX(O) listed in Kaza, Mangalagiri.',
      time: '3h ago',
      unread: false,
    },
  ]);

  const [inquiries, setInquiries] = useState([
    {
      id: 'inq-1',
      buyerName: 'Rohan Reddy',
      productTitle: 'iPhone 15 Pro Max 256GB Natural Titanium',
      offeredPrice: 81000,
      message: 'Can pick up today evening near Benz Circle. Final price?',
      time: '18m ago',
      status: 'pending',
    },
    {
      id: 'inq-2',
      buyerName: 'Suresh K.',
      productTitle: '2022 Hyundai Creta SX(O) Turbo Petrol',
      offeredPrice: 1340000,
      message: 'Is complete showroom service history available for inspection?',
      time: '1h ago',
      status: 'pending',
    },
    {
      id: 'inq-3',
      buyerName: 'Anita Sen',
      productTitle: 'MacBook Pro 16" M3 Pro - Space Black',
      offeredPrice: 138000,
      message: 'Interested in buying this weekend if AppleCare+ transfers.',
      time: '3h ago',
      status: 'accepted',
    },
  ]);

  const [reports, setReports] = useState([]);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const addNotification = useCallback((title, message) => {
    setNotifications((prev) => [
      {
        id: Date.now().toString(),
        title,
        message,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
  }, []);

  const toggleWishlist = (id) => {
    const strId = String(id);
    setWishlist((prev) => {
      const normalized = prev.map(String);
      const updated = normalized.includes(strId)
        ? normalized.filter((item) => item !== strId)
        : [...normalized, strId];
      localStorage.setItem('sellspot_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  // Exact Area + City Reverse Geocoding
  const detectLiveLocation = useCallback(
    (silent = false) => {
      if (!navigator.geolocation) {
        if (!silent) showToast('Geolocation is not supported by your browser.', 'error');
        return;
      }
      setDetectingLocation(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
            );
            const data = await res.json();
            const addr = data.address || {};

            const area =
              addr.suburb ||
              addr.neighbourhood ||
              addr.village ||
              addr.hamlet ||
              addr.road ||
              addr.residential ||
              '';
            const city =
              addr.city ||
              addr.town ||
              addr.county ||
              addr.state_district ||
              '';
            const state = addr.state || '';

            const parts = [area, city, state].filter(Boolean);
            const formattedLocation =
              parts.length > 0 ? parts.slice(0, 3).join(', ') : 'Kaza, Mangalagiri, AP';

            setSelectedCity(formattedLocation);
            addNotification(
              'Live Location Synced',
              `Showing local deals in ${formattedLocation} first.`
            );
            if (!silent) showToast(`Location updated to ${formattedLocation}`);
          } catch {
            // Keep fallback location if offline
          } finally {
            setDetectingLocation(false);
          }
        },
        () => {
          setDetectingLocation(false);
          if (!silent) {
            showToast('Allow location permission in your browser to detect your exact area.', 'error');
          }
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    },
    [addNotification, showToast]
  );

  // Automatically detect exact location whenever a user logs in
  useEffect(() => {
    if (user) {
      detectLiveLocation(true);
    }
  }, [user, detectLiveLocation]);

  const addListing = (newAd) => {
    const created = {
      ...newAd,
      id: Date.now().toString(),
      timeAgo: 'Just now',
      verified: true,
      featured: true,
      sold: false,
      rating: '5.0',
      condition: 'Just Listed',
      sellerJoined: 'Member since 2026',
      gallery: [newAd.image],
    };
    setListings((prev) => [created, ...prev]);
    addNotification('Ad Published Live!', `"${newAd.title}" is now visible to local buyers.`);
    showToast('Your ad is now live on SellSpot!');
  };

  const deleteListing = (id) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
    showToast('Listing removed', 'error');
  };

  const toggleFeatured = (id) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      )
    );
  };

  const toggleVerified = (id) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, verified: !item.verified } : item
      )
    );
  };

  const toggleSoldStatus = (id) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, sold: !item.sold } : item
      )
    );
  };

  const updateListingPrice = (id, newPrice) => {
    setListings((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const oldPrice = Number(item.price);
        return {
          ...item,
          originalPrice: newPrice < oldPrice ? oldPrice : item.originalPrice,
          price: Number(newPrice),
        };
      })
    );
    addNotification(
      'Price Updated',
      `Listing price updated to ₹${Number(newPrice).toLocaleString('en-IN')}.`
    );
    showToast(`Price updated to ₹${Number(newPrice).toLocaleString('en-IN')}`);
  };

  const submitOffer = ({ listingId, listingTitle, buyerName, amount, message }) => {
    const newInquiry = {
      id: `inq-${Date.now()}`,
      listingId,
      buyerName,
      productTitle: listingTitle,
      offeredPrice: Number(amount),
      message,
      time: 'Just now',
      status: 'pending',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    addNotification(
      'New Buyer Offer Received!',
      `${buyerName} offered ₹${Number(amount).toLocaleString('en-IN')} for "${listingTitle}".`
    );
  };
  

  const reportListing = ({ listingId, listingTitle, reason, details, reportedBy }) => {
    const newReport = {
      id: `rep-${Date.now()}`,
      listingId,
      listingTitle,
      reason,
      details,
      reportedBy,
      time: 'Just now',
    };
    setReports((prev) => [newReport, ...prev]);
    addNotification(
      'Moderation Alert: Ad Flagged',
      `"${listingTitle}" was reported for "${reason}" by ${reportedBy}.`
    );
  };

  const respondToInquiry = (id, status) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    addNotification(
      status === 'accepted' ? 'Offer Accepted!' : 'Offer Declined',
      'Buyer has been notified of your response.'
    );
    showToast(status === 'accepted' ? 'Offer accepted!' : 'Offer declined', status === 'accepted' ? 'success' : 'error');
  };

  return (
    <ListingContext.Provider
      value={{
        listings,
        searchQuery,
        setSearchQuery,
        selectedCity,
        setSelectedCity,
        detectLiveLocation,
        detectingLocation,
        wishlist,
        toggleWishlist,
        wishlistOpen,
        setWishlistOpen,
        notifications,
        markAllNotificationsRead,
        addNotification,
        addListing,
        deleteListing,
        toggleFeatured,
        toggleVerified,
        toggleSoldStatus,
        updateListingPrice,
        inquiries,
        submitOffer,
        respondToInquiry,
        reports,
        reportListing,
        showToast,
      }}
    >
      {children}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[99999] flex items-center gap-2.5 rounded-2xl border border-blue-500/30 bg-[#0C1322]/95 px-4 py-3 text-xs font-extrabold text-white shadow-2xl backdrop-blur-xl animate-bounce">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              toast.type === 'error' ? 'bg-rose-500' : 'bg-amber-400'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </ListingContext.Provider>
  );
}

export const useListings = () => useContext(ListingContext);
