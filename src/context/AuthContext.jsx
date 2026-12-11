import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sellspot_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('sellspot_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('sellspot_user');
    }
  };

  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    // Silent Admin detection (no Admin selector shown on Login UI)
    if (
      (cleanEmail === 'admin@sellspot.com' || cleanEmail === 'admin@spotlight.com') &&
      password === 'admin123'
    ) {
      const adminUser = {
        id: 'admin-01',
        name: 'System Admin',
        email: cleanEmail,
        role: 'admin',
        freeAdsUsed: 0,
        membership: {
          planId: 'elite',
          name: 'Dealer Elite',
          adsRemaining: 999,
          expiresIn: 'Unlimited',
        },
      };
      saveUser(adminUser);
      return { success: true, role: 'admin' };
    }

    if (cleanEmail && password.length >= 4) {
      const rawName = cleanEmail.split('@')[0].replace(/[._]/g, ' ');
      const normalUser = {
        id: `user-${Date.now()}`,
        name: rawName.charAt(0).toUpperCase() + rawName.slice(1),
        email: cleanEmail,
        role: 'user',
        freeAdsUsed: 0, // Every user gets 2 free posts before subscription is required
        membership: null,
      };
      saveUser(normalUser);
      return { success: true, role: 'user' };
    }

    return { success: false, message: 'Please enter a valid email and password.' };
  };

  const activateMembership = (plan) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      membership: {
        planId: plan.id,
        name: plan.name,
        adsRemaining: plan.adsLimit,
        expiresIn: plan.duration,
      },
    };
    saveUser(updatedUser);
  };

  const recordAdPosted = () => {
    if (!user) return;

    // If user has an active paid membership, decrement its quota
    if (user.membership && user.membership.adsRemaining > 0) {
      saveUser({
        ...user,
        membership: {
          ...user.membership,
          adsRemaining: Math.max(0, user.membership.adsRemaining - 1),
        },
      });
      return;
    }

    // Otherwise increment their free ads used (max 2 free ads)
    saveUser({
      ...user,
      freeAdsUsed: (user.freeAdsUsed || 0) + 1,
    });
  };

  const logout = () => saveUser(null);

  const freeAdsLeft = Math.max(0, 2 - (user?.freeAdsUsed || 0));
  const canPostAd = Boolean(
    user && (user.role === 'admin' || freeAdsLeft > 0 || (user.membership && user.membership.adsRemaining > 0))
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        activateMembership,
        recordAdPosted,
        freeAdsLeft,
        canPostAd,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
