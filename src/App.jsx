import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  STORAGE_KEY,
  bookSession,
  cancelBooking,
  completeBooking,
  createOffer,
  createSeedState,
  getLearnerSessions,
  getMemberBalance,
  getMentorBookings,
  loadOrSeedState,
  rateBooking,
  saveStateToStorage,
  switchActiveMember,
  verifyAllMemberBalances,
} from './lib/engine.js';
import Navbar from './components/Navbar.jsx';
import HeroLanding from './components/HeroLanding.jsx';
import MarketplaceView from './components/MarketplaceView.jsx';
import WalletView from './components/WalletView.jsx';
import MySessionsView from './components/MySessionsView.jsx';
import MentorDeskView from './components/MentorDeskView.jsx';
import BookingModal from './components/BookingModal.jsx';
import Footer from './components/Footer.jsx';
import ToastContainer from './components/ui/ToastContainer.jsx';

const THEME_KEY = 'skillswap_theme_v1';

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const loaded = loadOrSeedState(raw);
      saveStateToStorage(loaded);
      return loaded;
    } catch {
      return createSeedState();
    }
  });

  const [activeTab, setActiveTab] = useState('marketplace');
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastSeq = useRef(1);
  const mainSectionRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [darkMode]);

  useEffect(() => {
    saveStateToStorage(state);
  }, [state]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (type, message, title = '') => {
      const id = `toast-${toastSeq.current++}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message, title }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const activeMember = useMemo(
    () => state.members.find((m) => m.id === state.activeMemberId) || state.members[0],
    [state]
  );
  const activeBalance = useMemo(
    () => getMemberBalance(state, activeMember.id),
    [state, activeMember.id]
  );
  const activeLearnerSessions = useMemo(
    () => getLearnerSessions(state, activeMember.id),
    [state, activeMember.id]
  );
  const activeBookedCount = useMemo(
    () => activeLearnerSessions.filter((b) => b.status === 'Booked').length,
    [activeLearnerSessions]
  );
  const pendingMentorCount = useMemo(
    () =>
      getMentorBookings(state, activeMember.id).filter((b) => b.status === 'Booked').length,
    [state, activeMember.id]
  );
  const ledgerCheck = useMemo(() => verifyAllMemberBalances(state), [state]);

  const selectedOffer = useMemo(
    () => state.offers.find((o) => o.id === selectedOfferId) || null,
    [state.offers, selectedOfferId]
  );

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const scrollToWorkspace = (tab) => {
    setActiveTab(tab);
    mainSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSwitchMember = (memberId) => {
    const res = switchActiveMember(state, memberId);
    if (!res.ok) {
      notify('error', res.error, 'Switch Failed');
      return;
    }
    setState(res.state);
    setSelectedOfferId(null);
    setBookingConfirmation(null);
    notify('info', `Switched active member to ${res.member.name}.`, 'Member Switched');
  };

  const handleResetDemo = () => {
    const fresh = createSeedState();
    setState(fresh);
    setSelectedOfferId(null);
    setBookingConfirmation(null);
    notify('success', 'Demo data restored to initial seed state.', 'Demo Reset');
  };

  const handleOwnOfferClick = (offer) => {
    const slotId = offer.slots?.[0]?.id;
    const res = bookSession(state, {
      learnerId: state.activeMemberId,
      offerId: offer.id,
      slotId,
    });
    if (!res.ok) {
      notify('error', res.error, 'Booking Blocked');
    }
  };

  const handleConfirmBook = (offerId, slotId) => {
    const res = bookSession(state, {
      learnerId: state.activeMemberId,
      offerId,
      slotId,
    });
    if (!res.ok) {
      notify('error', res.error, 'Booking Blocked');
      return res;
    }
    setState(res.state);
    setSelectedOfferId(null);
    setBookingConfirmation(res);
    notify(
      'success',
      `Booked "${res.booking.offerTitle}" (${res.booking.id}). ${res.booking.credits} credits deducted.`,
      'Session Booked'
    );
    return res;
  };

  const handleCancelBooking = (bookingId) => {
    const res = cancelBooking(state, {
      memberId: state.activeMemberId,
      bookingId,
    });
    if (!res.ok) {
      notify('error', res.error, 'Cancellation Blocked');
      return;
    }
    setState(res.state);
    notify(
      'success',
      `Cancelled ${res.booking.id}. Refunded ${res.refundAmount} credit${
        res.refundAmount === 1 ? '' : 's'
      } (${res.isFullRefund ? '100% refund' : '50% rounded down'}) and reopened slot.`,
      'Booking Cancelled'
    );
  };

  const handleCompleteBooking = (bookingId) => {
    const res = completeBooking(state, {
      mentorId: state.activeMemberId,
      bookingId,
    });
    if (!res.ok) {
      notify('error', res.error, 'Cannot Complete');
      return;
    }
    setState(res.state);
    notify(
      'success',
      `Completed ${res.booking.id}! +${res.earnedCredits} credits added to your wallet.`,
      'Session Completed'
    );
  };

  const handleRateBooking = (bookingId, score) => {
    const res = rateBooking(state, {
      learnerId: state.activeMemberId,
      bookingId,
      score,
    });
    if (!res.ok) {
      notify('error', res.error, 'Rating Blocked');
      return;
    }
    setState(res.state);
    notify(
      'success',
      `Rated ${res.booking.offerTitle} ${score}/5! Updated average: ${res.averageRating?.average.toFixed(
        1
      )}★.`,
      'Thank You'
    );
  };

  const handleCreateOffer = (payload) => {
    const res = createOffer(state, {
      mentorId: state.activeMemberId,
      ...payload,
    });
    if (!res.ok) {
      notify('error', res.error, 'Invalid Offer');
      return res;
    }
    setState(res.state);
    notify(
      'success',
      `Published "${res.offer.title}" with ${res.offer.slots.length} open slot(s).`,
      'Offer Published'
    );
    return res;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B1020] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        state={state}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onSwitchMember={handleSwitchMember}
        onResetDemo={handleResetDemo}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        activeSessionCount={activeBookedCount}
        pendingMentorCount={pendingMentorCount}
      />

      <HeroLanding
        totalOffers={state.offers.length}
        totalBookings={state.bookings.length}
        activeMemberName={activeMember.name}
        activeBalance={activeBalance}
        onExploreMarketplace={() => scrollToWorkspace('marketplace')}
        onOpenMentorDesk={() => scrollToWorkspace('mentor')}
      />

      <main
        ref={mainSectionRef}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'marketplace' && (
              <MarketplaceView
                state={state}
                onSelectOffer={(offer) => {
                  setBookingConfirmation(null);
                  setSelectedOfferId(offer.id);
                }}
                onOwnOfferClick={handleOwnOfferClick}
              />
            )}

            {activeTab === 'wallet' && <WalletView state={state} onNotify={notify} />}

            {activeTab === 'sessions' && (
              <MySessionsView
                state={state}
                onCancelBooking={handleCancelBooking}
                onRateBooking={handleRateBooking}
                onExploreMarketplace={() => setActiveTab('marketplace')}
              />
            )}

            {activeTab === 'mentor' && (
              <MentorDeskView
                state={state}
                onCreateOffer={handleCreateOffer}
                onCompleteBooking={handleCompleteBooking}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={scrollToWorkspace} ledgerVerified={ledgerCheck.ok} />

      <BookingModal
        offer={selectedOffer}
        activeMember={activeMember}
        activeBalance={activeBalance}
        activeBookingsCount={activeBookedCount}
        confirmation={bookingConfirmation}
        onClose={() => {
          setSelectedOfferId(null);
          setBookingConfirmation(null);
        }}
        onConfirmBook={handleConfirmBook}
        onGoToSessions={() => {
          setSelectedOfferId(null);
          setBookingConfirmation(null);
          setActiveTab('sessions');
        }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
