# SkillSwap — Peer Skill Exchange & Time-Credit Platform

**Roll No:** `2601030085`

SkillSwap is a peer-to-peer student skill exchange web application powered by time credits instead of money. Every student starts with **10 time credits**, teaches peer sessions on the Mentor Desk to earn credits upon completion, and spends credits to book 30 or 60-minute mentoring slots in the Marketplace.

---

## Completed Features

### Core Architecture & Persistence
- **Pure Domain Engine ([`src/lib/engine.js`](./src/lib/engine.js))**: All booking, cancellation, completion, rating, offer creation, and ledger logic lives in pure functions returning `{ ok, error, ... }` results using real wall-clock time (`Date.now()`).
- **LocalStorage Persistence + Safe Recovery**: State persists automatically under `skillswap_state_v1`, safely falls back to seeded data if `localStorage` is empty or corrupted, and includes a **Reset Demo** action in the navbar.
- **6 Switchable Demo Members**: Live navbar member switcher displaying avatar, name, and live credit balance across Aarav Mehta, Priya Nair, Rohan Verma, Kabir Kapoor, Meera Iyer, and Zara Khan.

### Five Required Modules
1. **Skill Marketplace**
   - 14 seeded skill offers across 6 categories (`Coding`, `Design`, `Music`, `Languages`, `Academics`, `Career`) and 3 levels (`Beginner`, `Intermediate`, `Advanced`).
   - Simultaneous search (title or mentor), category & level filtering, and sorting (`Highest Rated`, `Credits Low → High`, `Credits High → Low`, `Most Open Slots`).
   - `"Fully Booked"` badge + disabled Book button when 0 open future slots exist; prevents booking your own offer.
2. **Credit Wallet**
   - Live balance with animated counter and interactive 3D flipping/rotating gold coin.
   - Full transaction ledger (`booking`, `refund`, `earning`) with date, signed amount, related booking ID, and counterparty.
   - Verified balance invariant on every member: `balance = 10 + sum(ledger entries)`.
3. **Session Booking**
   - Relative 7-day time slots with one learner per slot, immediate debit ledger entry, and confirmation modal with unique Booking ID (`BK-...`).
   - Blocks with clear messages for: insufficient credits, taken/past slot, 3 active bookings cap, overlapping session time, and own-offer booking.
4. **My Sessions**
   - Lists learner bookings with Booking ID, skill, mentor, time, credits, and status (`Booked`, `Completed`, `Cancelled`).
   - Cancellation refund rules (`2h+` before start = 100% refund; `< 2h` before start = `Math.floor(cost * 0.5)`), freeing the slot and writing a refund ledger entry.
   - One-time 1–5 star rating after session completion that updates the offer's average rating and blocks repeat ratings.
5. **Mentor Desk**
   - Offer creation form with field-level validation (title, category, level, duration, 1–5 credit cost, and at least one future time slot).
   - Bookings list sorted by start time; completion allowed only at or after start time (never on cancelled sessions), crediting the mentor via an `earning` ledger entry.

### Bonus Features & Design
- **3D & Motion**: Lazy-loaded Three.js / `@react-three/fiber` hero scene (glowing hourglass + floating gold coins with mouse parallax, DPR cap, off-screen `IntersectionObserver` pause, and mobile/no-WebGL CSS fallback), CSS 3D tilt Marketplace cards, Framer Motion transitions, and toast notifications.
- **Extras**: Ledger CSV export, Recommended Offers strip, Upcoming Schedule calendar view, and Campus Mentor Leaderboard.
- **Deployment Ready**: Includes `vercel.json` and `netlify.toml` SPA routing configuration.

---

## Run & Build Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run pure domain engine unit tests
npm test

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## AI Tools Used

- **Antigravity (Google DeepMind coding assistant)**: Used to design the pure functional state engine (`src/lib/engine.js`), build the React + Tailwind + Three.js UI components, write unit tests (`tests/engine.test.js`), and execute headless Chrome verification against all 8 end-to-end scenarios.

---

## Known Issues & Notes

- **No Backend / Single-Browser State**: All data is stored client-side in `localStorage` (`skillswap_state_v1`), so bookings and offers do not sync across separate browsers or devices.
- **Real-Time Clock Dependency**: Session start-time checks and 2-hour cancellation windows evaluate against the user's local system clock (`Date.now()`). Use **Reset Demo** to refresh relative seed timestamps at any time.
- **Bundle Chunk Size**: Three.js and `@react-three/drei` are code-split into a separate lazy-loaded `three-vendor` chunk (`~959 kB` minified / `~265 kB` gzipped) so initial app load remains fast and WebGL never blocks core UI.
