# SellSpot — Hyper-Local Pre-Owned Marketplace

**SellSpot** is a modern, responsive OLX-style classifieds marketplace built with **React**, **Tailwind CSS v4**, **Framer Motion**, and **React Router**. Designed with a **Midnight Royal Blue & Warm Gold** aesthetic (plus a high-contrast daytime **Light Mode**), it enables neighborhood-level buying and selling with live GPS discovery, voice search, direct photo uploads/clipboard paste, and an executive admin command center.

---

## Key Features

- **Hyper-Local Discovery & Live GPS:** Auto-detects the user's neighborhood via browser geolocation + reverse geocoding, paired with custom city search (e.g., *Vijayawada, Hyderabad, Bengaluru, Chennai*).
- **Voice-Assisted Search:** Integrated speech-to-text search modal alongside instant keyword filtering across titles, categories, and locations.
- **Google Account Picker & Email Auth:** Dual-panel authentication supporting one-click Google account selection, personal email registration, and role-based access (`member` and `admin`).
- **Direct Image Upload & Clipboard Paste (`Ctrl + V`):** Sellers can attach product photos directly from their device, via drag-and-drop, or by pasting screenshots directly from the clipboard—no external image URLs required.
- **First-Time Seller Verification & Hover-Reveal Contact Card:** One-time seller contact profile setup (phone, WhatsApp, preferred public meetup landmark) that buyers can reveal on hover or tap.
- **Buyer Offer & Moderation Flows:** Interactive **Make an Offer** price negotiation modal, saved **Wishlist Drawer**, **Sold** status indicators, and **Report Ad** flagging.
- **Executive Admin Command Center (`/admin`):** Live GMV & MRR analytics, membership tier revenue breakdown, seller KYC verification, system-wide broadcast alerts, and real-time listing moderation.

---

## Tech Stack

- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (Custom Dark & Daytime Light Themes)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing & State:** React Router DOM + Context API (`AuthContext`, `ListingContext`, `ThemeContext`) with `localStorage` persistence

---

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<prasanthram28>/sellspot-marketplace.git
   cd sellspot-marketplace
