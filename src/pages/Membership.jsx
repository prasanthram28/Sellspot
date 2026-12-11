import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crown, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockListings';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingContext';

export default function Membership() {
  const { user, activateMembership } = useAuth();
  const { addNotification } = useListings();
  const navigate = useNavigate();

  const handleSelectPlan = (plan) => {
    if (!user) {
      navigate('/login');
      return;
    }
    activateMembership(plan);
    addNotification(
      `${plan.name} Activated!`,
      `You can now publish up to ${plan.adsLimit} local listings.`
    );
    navigate('/post-ad');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3.5 py-1 text-xs font-extrabold text-amber-500">
          <Crown className="h-4 w-4" />
          SellSpot Seller Membership
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
          Choose Your Seller Plan to Post Ads
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          To keep SellSpot 100% spam-free and verified, sellers activate a quick pass before listing items in their neighborhood.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {MEMBERSHIP_PLANS.map((plan, idx) => {
          const isPopular = plan.id === 'pro';
          const isCurrent = user?.membership?.planId === plan.id;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 shadow-xl transition-all ${
                isPopular
                  ? 'border-emerald-500 bg-gradient-to-b from-emerald-950/40 to-white dark:to-[#111916] scale-[1.02]'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#111916]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                      isPopular
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {plan.badge}
                  </span>
                  {isPopular && <Sparkles className="h-5 w-5 text-emerald-400" />}
                </div>

                <h2 className="mt-5 text-xl font-extrabold">{plan.name}</h2>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
                    ₹{plan.price}
                  </span>
                  <span className="text-xs text-slate-500">/ {plan.duration}</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span className="text-slate-700 dark:text-slate-200">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelectPlan(plan)}
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold transition-all cursor-pointer ${
                  isPopular
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400'
                    : 'bg-slate-900 text-white dark:bg-white/10 dark:hover:bg-emerald-500 dark:hover:text-slate-950'
                }`}
              >
                {isCurrent ? 'Active Plan • Post Ad' : `Activate ${plan.name}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
