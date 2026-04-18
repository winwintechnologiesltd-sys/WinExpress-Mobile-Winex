# WinExpress Mobile App

> A cross-platform fintech mobile application built with React Native & Expo, enabling users to manage wallet balances, transfer money, pay bills, manage cards, and earn loyalty points.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Navigation Architecture](#navigation-architecture)
- [State Management](#state-management)
- [Design System](#design-system)
- [Key Screens & Flows](#key-screens--flows)
- [Component Conventions](#component-conventions)
- [Scripts Reference](#scripts-reference)

---

## Overview

**WinExpress** (package: `com.mydove.winexmobileapp`) is a Nigerian fintech/wallet super-app. Users onboard, verify their identity (KYC tiers), and can then:

- Send and receive money
- Buy airtime and pay bills
- Manage a **WinExpress Corporate Card**
- Earn and track **loyalty points** (Winex Points)
- Browse merchant deals and cashback offers via a **Discover** section
- View full transaction history

The app targets **iOS** and **Android**, with portrait-only orientation and support for both light and dark UI themes.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React Native](https://reactnative.dev/) `0.81.5` with [Expo](https://expo.dev/) `~54` |
| Language | TypeScript `~5.9` |
| Navigation | [Expo Router](https://expo.github.io/router/) `~6` (file-based routing) |
| State Management | [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) |
| HTTP Client | [Axios](https://axios-http.com/) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Yup](https://github.com/jquense/yup) validation |
| Animations | [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) `~4.1` |
| Storage | [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) + [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) |
| Icons | [@expo/vector-icons](https://icons.expo.fyi/) (Ionicons) + [Lucide React Native](https://lucide.dev/) |
| Crypto | [CryptoJS](https://github.com/brix/crypto-js) + [Expo Crypto](https://docs.expo.dev/versions/latest/sdk/crypto/) |
| Gestures | [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) |

---

## Features

### Authentication & Onboarding
- Onboarding splash/intro screens
- User **signup** with phone number verification (OTP)
- Secure **login**
- **Forgot password** → verify phone → set new password flow
- **PIN setup** on first login (stored securely)
- PIN **reset** flow from the profile menu

### Home Dashboard
- Personalised greeting with user avatar and **KYC tier badge**
- Animated wallet **balance card** with show/hide toggle
- Quick action buttons: **Add Money** / **Send Money**
- **Winex Points** summary card linking to full points breakdown
- Quick-service grid: **Airtime**, **Data**, **TV**, **Bills**
- Horizontal **Discover** carousel (merchant deals & cashback)
- Recent **transaction history** feed

### Money Transfer
- **Send Money** — search by phone/account, enter amount, review & confirm with PIN modal
- **Airtime** top-up — select network, enter phone number, choose amount

### Cards
- View **WinExpress Corporate Card** (dark blue card with chip UI)
- **Get Card** application flow → card details → payment → success
- **Link external card** (stub)
- Card benefits: cashback at WinEx vendors, secure chip-and-PIN

### Transactions
- Full **transaction list** with filter dropdown
- Detailed **transaction receipt** view
- **Airtime purchase** history

### Discover
- Merchant/deal catalogue with cashback tags
- Dedicated discover browse page

### Profile & Settings (More menu)
- **Personal Information** — view and update profile details
- **Account Details** — bank account/wallet info
- **Account Limits** — expandable KYC tier cards (Tier 1 → 3) with daily limits & max balance, upgrade CTA
- **Tier Upgrade** — KYC upgrade flow
- **NIN Details** — NIN registration/verification
- **Change Password** — authenticated password update with phone verify step
- **Reset PIN**
- **Settings** — app preferences

---

## Project Structure

```
winex-mobile-app/
├── app/                        # Expo Router file-based routes
│   ├── _layout.tsx             # Root layout (Stack navigator, providers)
│   ├── index.tsx               # Entry / redirect logic
│   ├── (onboarding)/           # Onboarding splash screens
│   ├── (auth)/                 # Auth group (login, signup, OTP, PIN, password)
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   ├── verify-phone.tsx
│   │   ├── set-password.tsx
│   │   ├── set-pin.tsx
│   │   ├── forget-password.tsx
│   │   ├── forget-verify-phone.tsx
│   │   └── new-password.tsx
│   ├── (tabs)/                 # Bottom tab navigator
│   │   ├── (home)/             # Home tab
│   │   ├── (transaction)/      # Transactions tab
│   │   ├── (cards)/            # Cards tab
│   │   ├── (discover)/         # Discover tab
│   │   └── (more)/             # Profile/More tab
│   ├── transfer/               # Transfer stack (send money, airtime, points)
│   ├── cards/                  # Card flows (details, payment, success)
│   ├── tranx/                  # Transaction details stack
│   ├── discover/               # Discover stack
│   └── more/                   # Profile sub-screens stack
│
├── components/                 # Shared & screen-specific components
│   ├── screens/                # Full-screen UI logic (one folder per feature)
│   │   ├── Home/               # Home screen + sub-components
│   │   ├── Auth/               # Login / Create Account screens
│   │   ├── Cards/              # Cards UI
│   │   ├── Transfer/           # Send Money, Airtime amount input
│   │   ├── Transaction/        # Transaction list, airtime page, details
│   │   ├── Discover/           # Discover browse
│   │   ├── Menu/               # All profile/settings sub-screens
│   │   └── Onboarding/         # Onboarding screens
│   ├── ui/                     # Primitive UI components (TextInput, Spinner, icons)
│   ├── Button.tsx / Button2.tsx
│   ├── Header.tsx              # Reusable header (back button, title, right slot)
│   ├── Modal.tsx               # Generic modal wrapper
│   ├── ConfirmationModal.tsx
│   ├── TransferConfirmationModal.tsx
│   └── PinModal.tsx            # 4-digit PIN entry modal (used for transfer auth)
│
├── constants/                  # Design tokens
│   ├── Color.ts                # Brand colour palette
│   ├── Typography.ts           # Font sizes & weights
│   └── theme.ts                # Light/dark theme colours + platform font stacks
│
├── context/
│   └── ToastContext.tsx        # Global toast/notification context & provider
│
├── hooks/
│   ├── useAuth.ts              # Auth hook (to be implemented)
│   ├── useTheme.ts             # Active theme accessor
│   ├── use-color-scheme.ts     # Platform colour scheme detection
│   └── use-theme-color.ts      # Themed colour helper
│
├── types/                      # Global TypeScript type definitions
│   ├── global.d.ts
│   ├── signup.ts               # Signup / user types
│   └── otp.ts                  # OTP flow types
│
├── utils/
│   └── errorHandler.ts         # Centralised API/runtime error handling
│
├── assets/                     # Static assets
│   ├── fonts/                  # Custom font files
│   ├── images/                 # Icons, splash, adaptive icon
│   ├── onboarding/             # Onboarding illustration images
│   └── svg/                    # SVG assets
│
├── app.json                    # Expo app configuration
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** ≥ 18.x — [Download](https://nodejs.org/)
- **npm** ≥ 9.x (comes with Node)
- **Expo CLI** (optional, installed on demand via `npx`)
- **iOS Simulator** (macOS only — requires Xcode) or **Android Emulator** (requires Android Studio)
- **Expo Go** app on a physical device (for quick testing without a simulator)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd WinExpress-Mobile-Winex

# 2. Install dependencies
npm install
```

### Running the App

```bash
# Start the Expo dev server (shows QR code + device options)
npm start
# or
npx expo start
```

From the Expo CLI menu you can then press:

| Key | Action |
|---|---|
| `i` | Open in iOS Simulator |
| `a` | Open in Android Emulator |
| `w` | Open in browser (web) |
| `s` | Switch between Expo Go / dev build |

**Run natively (requires local build tools):**

```bash
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Browser
```

---

## Navigation Architecture

The app uses **Expo Router's file-based routing**, where the directory structure under `app/` maps directly to routes.

```
Root Stack (app/_layout.tsx)
│
├── index.tsx                   → Entry redirect (onboarding / auth / tabs)
├── (onboarding)/               → Onboarding flow (stack)
├── (auth)/                     → Login & signup flow (stack)
├── (tabs)/                     → Main app with Bottom Tab Navigator
│   ├── (home)        → tab: Home
│   ├── (transaction) → tab: Transactions
│   ├── (cards)       → tab: Cards
│   ├── (discover)    → tab: Discover
│   └── (more)        → tab: Profile / More
│
├── transfer/                   → Overlay stack: Send Money, Airtime
├── cards/                      → Overlay stack: Card Details, Payment, Success
├── tranx/                      → Overlay stack: Transaction Details
├── discover/                   → Overlay stack: Discover Browse
└── more/                       → Overlay stack: Profile Sub-Screens
```

> **Why the overlay stacks?** Screens like "Send Money" or "Card Details" need to push over the tab bar without living *inside* a specific tab. They are defined as sibling stacks to `(tabs)` in the root navigator.

---

## State Management

Redux Toolkit is set up at the root level in `app/_layout.tsx` via `<Provider store={store}>`.

- Use **Redux slices** (via `createSlice`) for global state (auth session, wallet balance, user profile, etc.)
- Use **local `useState`** for UI-only state (modal open/closed, selected option, etc.)
- Prefer **React Hook Form** for all form state — do **not** put form field values in Redux.

---

## Design System

Colours and typography are centralised in `constants/`:

| File | Purpose |
|---|---|
| `Color.ts` | Brand palette: primary `#1e1c1b` (dark), accent `#ff9900` (orange), semantic colours |
| `Typography.ts` | Font size scale (`sm`, `md`, `lg`, etc.) and weight tokens |
| `theme.ts` | Maps tokens to light/dark theme; platform-specific font families |

**Brand colours at a glance:**

| Token | Value | Usage |
|---|---|---|
| Primary | `#1e1c1b` | Buttons, headings, card background |
| Accent / Orange | `#ff9900` | Tier badges, points icon, highlights |
| Light Background | `#fcf8f3` | Service icon backgrounds, subtle fills |
| Success | `#4CAF50` | Credit transaction amounts |
| Error / Debit | `#DC3545` | Debit transaction amounts |

Always reference these tokens instead of hardcoding hex values in components.

---

## Key Screens & Flows

### Auth Flow
```
Onboarding → Signup → Verify Phone (OTP) → Set Password → Set PIN → (tabs)
                                        ↓
                            Login → (tabs)
                                        ↓
                    Forgot Password → Verify Phone → New Password → Login
```

### Transfer Flow
```
Home (Send Money button)
  └→ transfer/send-money    (recipient search)
       └→ transfer/amount-input  (enter amount + review)
            └→ PinModal          (confirm with PIN)
                 └→ Success toast / transaction recorded
```

### Card Flow
```
(tabs)/(cards) → cards/card-details → cards/payment-details → cards/payment-success
```

### KYC Tier Upgrade
```
more/account-limit → more/tier-upgrade → (NIN / phone verify steps)
```

---

## Component Conventions

1. **Screen components live in `components/screens/<Feature>/`** — they contain the full page UI and business logic. Route files under `app/` are thin wrappers that simply render the screen component.

2. **Route files are minimal:**
   ```tsx
   // app/transfer/send-money.tsx
   import SendMoney from '@/components/screens/Transfer/SendMoney';
   export default SendMoney;
   ```

3. **Use the `Header` component** for all screen headers — it supports `showBackButton`, `title`, `titleAlignment`, and a `rightComponent` slot.

4. **Use `PinModal`** for any action requiring PIN verification (transfers, sensitive settings changes).

5. **Use `ToastContext`** for feedback messages instead of `Alert` — call `showToast(message, type)` from any component wrapped in `ToastProvider`.

6. **Form screens** must use `react-hook-form` with a `yup` schema — see the signup or OTP types in `types/` for reference shapes.

---

## Scripts Reference

| Script | Command | Description |
|---|---|---|
| `start` | `expo start` | Start Expo dev server |
| `ios` | `expo run:ios` | Run on iOS Simulator (requires Xcode) |
| `android` | `expo run:android` | Run on Android Emulator (requires Android Studio) |
| `web` | `expo start --web` | Run in browser |
| `lint` | `expo lint` | Lint the codebase with ESLint |
| `reset-project` | `node ./scripts/reset-project.js` | Reset app to blank slate ⚠️ |

> ⚠️ `reset-project` is a scaffold utility from Expo's starter — **do not run it** on an existing codebase as it will overwrite the `app/` directory.

---

## App Configuration

Key values from `app.json`:

| Property | Value |
|---|---|
| App Name | `winex-mobile-app` |
| Version | `1.0.0` |
| iOS Bundle ID | `com.mydove.winexmobileapp` |
| Android Package | `com.mydove.winexmobileapp` |
| Deep Link Scheme | `winexmobileapp` |
| Orientation | Portrait only |
| New Architecture | Enabled (`newArchEnabled: true`) |
| React Compiler | Enabled (experimental) |
| Typed Routes | Enabled |

---

*For questions about specific features or implementation details, reach out to the project lead.*
