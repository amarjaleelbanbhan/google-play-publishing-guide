# Google Play Publishing Guide (2026 Edition) 🚀

[![Deploy to GitHub Pages](https://github.com/amarjaleelbanbhan/google-play-publishing-guide/actions/workflows/deploy.yml/badge.svg)](https://github.com/amarjaleelbanbhan/google-play-publishing-guide/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8.svg)](https://tailwindcss.com/)
[![Target API 35](https://img.shields.io/badge/Target_SDK-API_35_(Android_15)-green.svg)](https://developer.android.com/)

> **The ultimate production-ready, interactive Google Play Console publishing guide and developer handbook on the Web.**

Live Website: **[https://amarjaleelbanbhan.github.io/google-play-publishing-guide/](https://amarjaleelbanbhan.github.io/google-play-publishing-guide/)**

---

## 🌟 Overview

Navigating Google Play Console requirements in **2026** can be daunting. From **Target SDK Level 35 (Android 15)**, **16 KB memory page size C/C++ alignment**, **14-day 20-tester closed testing rules**, to mandatory **Data Safety account deletion web links**, missing a single requirement can result in app review rejections or store removals.

**Google Play Publishing Guide** is a modern, interactive web platform inspired by the visual craftsmanship of Apple, Stripe, Vercel, Linear, and Framer Motion. It empowers Android developers to prepare, verify, audit, and launch their applications with 100% policy compliance.

---

## ✨ Features

- 📘 **Complete 26-Step Interactive Guide**: 8 comprehensive publishing phases covering everything from DUNS verification to staged rollouts and Android Vitals thresholds.
- ⏱️ **Time & Difficulty Estimates**: Every step includes estimated completion times, key requirements, best practices, common pitfalls, and pro tips.
- ⚙️ **16 KB Page Alignment & Policy Checker**: Interactive diagnostic tool for verifying C/C++ shared library (`.so`) alignment flags (`-Wl,-z,max-page-size=16384`), NDK r27+, and `llvm-readelf` terminal commands.
- 🛡️ **Data Safety & Deletion Link Assistant**: Generates compliant Data Safety disclosures and validates mandatory hosted web deletion request URLs.
- 📋 **Interactive Pre-Launch Checklist**: Track progress locally in `localStorage`, export audit reports to JSON or Markdown (`.md`), filter by critical path, and record custom notes.
- 🔍 **Global Instant Search (`Cmd+K`)**: Search steps, policy guidelines, terminal commands, and developer FAQs instantly with keyboard navigation.
- 🌙 **Dark & Light Mode**: Built with glassmorphism, fluid typography, smooth Framer Motion micro-interactions, and accessible high-contrast colors.
- 🤖 **Automated CI/CD**: Pre-configured GitHub Actions workflow (`.github/workflows/deploy.yml`) for seamless deployment to GitHub Pages.

---

## 🏗️ 8 Publishing Phases Covered

1. **Phase 1**: Developer Account & Identity Verification ($25 fee, DUNS number, government ID).
2. **Phase 2**: Technical Requirements & App Build (Target API 35, 16 KB page size, Android App Bundle `.aab`, Play App Signing).
3. **Phase 3**: Play Console App Creation & General Setup (Categories, tags, store metadata).
4. **Phase 4**: Policy Declarations & Data Safety Compliance (Data Safety questionnaire, hosted privacy policy, IARC content ratings, COPPA, test user credentials).
5. **Phase 5**: Store Listing Assets & ASO (512x512 app icon, 1024x500 feature graphic, 16:9 phone/tablet screenshots, YouTube promo trailer).
6. **Phase 6**: Closed Testing & 14-Day 20-Tester Rule (Recruiting opted-in testers, 14 continuous days, Firebase Test Lab pre-launch reports, Production Access Application).
7. **Phase 7**: Production Release & Staged Rollout (Release notes, Managed Publishing, 5% → 20% → 100% staged rollouts).
8. **Phase 8**: Post-Launch Vitals, Updates & Compliance (Android Vitals crash rate <1.09% & ANR <0.47%, Play In-App Review API, In-App Updates, annual August policy refreshes).

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 6
- **Language**: TypeScript 5.8 (Strict Mode)
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Deployment**: GitHub Actions & GitHub Pages

---

## 🚀 Getting Started Locally

### Prerequisites

- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/amarjaleelbanbhan/google-play-publishing-guide.git

# Navigate into project directory
cd google-play-publishing-guide

# Install dependencies
npm install

# Start local dev server (Runs on port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the site.

---

## 📄 Build & Lint Commands

```bash
# Type check with TypeScript compiler
npm run lint

# Build production bundle to /dist
npm run build

# Preview production build locally
npm run preview
```

---

## 🚢 Deployment to GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`.

To deploy automatically:
1. Push your changes to the `main` branch:
   ```bash
   git add .
   git commit -m "feat: launch Google Play Publishing Guide 2026"
   git push origin main
   ```
2. Navigate to your repository settings on GitHub (**Settings > Pages**).
3. Set **Source** to **GitHub Actions**.
4. The GitHub Action will automatically build and publish the site to `https://amarjaleelbanbhan.github.io/google-play-publishing-guide/`.

---

## 🤝 Contributing

Contributions, bug reports, and policy updates are welcomed! If Google Play releases new developer policy updates, feel free to submit a Pull Request to keep the guide 100% up to date.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/PolicyUpdate`)
3. Commit your Changes (`git commit -m 'Add 2026 policy update'`)
4. Push to the Branch (`git push origin feature/PolicyUpdate`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Crafted with ❤️ for the global Android Developer Community.
</p>
