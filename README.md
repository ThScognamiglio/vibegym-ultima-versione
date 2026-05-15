# Vibe Gym 🏋️‍♂️

> **A Next-Generation Progressive Web App (PWA) for Personal Trainers and Clients.**

Vibe Gym is a full-stack fitness platform designed to bridge the gap between coaches and athletes. Built with a "Mobile-First" approach using **React 19** and **Vite**, it offers a native-app-like experience directly in the browser. It features real-time data synchronization via Firebase, advanced analytics, and a seamless workout logging experience.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Tech](https://img.shields.io/badge/react-v19-blue)
![Backend](https://img.shields.io/badge/firebase-v12-orange)

---

## ✨ Latest Updates (Current Sprint)

*   🧠 **AI Coaching Engine:** Upgraded predictive intelligence with scientific "neural potential" (RIR/RPE) captioning, replacing generic feedback.
*   🏆 **NSCA Strength Analytics System:** Advanced absolute strength matrix powered by the Epley formula `1RM = Weight × (1 + 0.0333 × Reps)`. Evaluates the athlete against absolute baseline criteria (Novellino to Elite).
*   📊 **Smart AI Deduplication:** Fix applied to `ConsistencyHeatmap` and `sRPE` chart aggregations using dynamic max constraints (`Math.max`) to protect physiological metrics from data inflation and dirty logs.
*   🏋️ **Industrial Plate Calculator:** Expanded visual Plate Calculator to support niche and commercial mechanics: Trap Bar (Hex) 25kg, Multipower 11kg, and Non-Barbell (0kg) setups.
*   🛡️ **Logic Constraints:** Excluded external-load-skewed calisthenics (Weighted Pullups, Pushups) from the absolute NSCA mapping to guarantee accuracy in athletic assessments.
*   📅 **Weekly Session Persistence:** Transitioned the dashboard checkmarks to a **weekly cycle** (Monday to Sunday). Sessions completed earlier in the week now stay checked, providing a clear visual record of weekly adherence.
*   🛡️ **Protective Workout Prompt:** Clicking a session completed on a previous day of the current week now triggers a choice modal. Users can choose to **view the historical recap** (read-only) or **repeat the workout today** as a new entry, preventing accidental data corruption.
*   📸 **Historical Recap & Social Share:** Previous sessions can now be viewed using the premium "Epic Session" recap UI. This allows users to download social share cards for past workouts with the **correct historical date** automatically applied.
*   🌍 **Full I18n Dashboard Support:** All chart instructions and metrics (RPE, Volume, Completion) now dynamically follow the user's language setting (EN/IT).

---

## 🌟 Key Features

### 🧢 For Personal Trainers (Coaches)
*   **Professional Client Management:** Invite and link clients using secure, unique invite codes with real-time status monitoring.
*   **Advanced Plan Architect:** Design complex, multi-day split workout plans with explicit support for **Supersets** (grouped exercises with managed Switch/Wait transitions).
*   **Dynamic Exercise Library:** Manage a global and private library of exercises including focus muscle groups, difficulty levels, and tutorial videos.
*   **Advanced Analytics Suite:** 
    *   **Workload Ratio (ACWR):** Predictive indicator (Acute vs Chronic) to prevent injuries.
    *   **Muscle Distribution:** Radar charts visualizing volume balance across muscle groups.
    *   **Fatigue vs Volume:** Composed charts mapping real tonnage against perceived effort (RPE).
    *   **Adherence & Heatmaps:** GitHub-style heatmaps and 14-day consistency bars.
*   **Real-time Supervision:** Immediate access to client logs, measurements, and historical performance trends.

### 🏃 For Clients (Athletes)
*   **Interactive Workout Logger:** Precision logging for weight, reps, and RPE. Features **Auto-Skipping detection** for skipped sets and AI-powered **Smart Suggestions** based on previous performance.
*   **RAMP Warm-Up Generator:** Automatically synthesizes a 3-step dynamic protocol (Blood Flow, CNS Prep, Load Acclimation) tailored entirely on the day's first heavy compound movement.
*   **Visual Plate Calculator:** 3D-like, visual component that computes exact symmetrical plate loading across varied standard bars (Olympic 20kg, EZ 8kg, Trap Bar 25kg, Multipower).
*   **Crash Recovery System:** Employs a robust `localStorage` session checkpoint locking the athlete's exact array index mid-workout, ensuring zero data loss if the browser tab crashes or reloads within a 4-hour window.
*   **Weekly Progression Hub:** Monday-reset visual checklist showing which sessions of the current split have been conquered.
*   **Premium Shareable Stats:** Generate "Epic Session" recap graphics ready for Instagram/TikTok, featuring localized QR codes and personal stats.
*   **Floating PiP Player:** Draggable Picture-in-Picture global player to watch exercise tutorials without interrupting the log.
*   **Body Metrics Tracker:** Monitor weight and physical circumferences with dynamic, filterable trend charts.
*   **Post-Workout Flexibility:** Return to and edit active sessions after completion to correct mistakes or add missed details.

### 🔐 Security & Data Sovereignty
*   **Firebase App Check:** Integrated active security mesh (reCAPTCHA Enterprise / Apple App Attest v3) to prevent unauthorized API requests and bot-spam attacks.
*   **Zero-Trust Permissions:** Hardened Firestore security rules guaranteeing strict row-level restrictions; workouts are only accessible to the owner and their authorized PT.
*   **GDPR Right to be Forgotten:** Permanent, one-touch account and cascading data deletion fulfilling international privacy standards.
*   **AI-Ready Data Export:** Export the entirety of training and physical history into structured JSON for complete data ownership or external LLM ingestion.
*   **Rate-Limiting & Quota Protections:** Built-in proactive safeguards against brute-force exports and database over-usage to remain consistently inside free tier limits.

### 📱 Technical Excellence
*   **Glassmorphism Premium UI:** Custom OLED-true dark mode with fluid `framer-motion` transitions and neon blur aesthetics.
*   **Full PWA Integration:** Fully installable on iOS/Android; features offline caching to ensure zero friction in gyms with poor signal.
*   **Automated Localization:** Fully localized in English and Italian (i18n), including all helper text and complex analytics descriptions.

---

## 📂 Project Structure

```text
vibe-gym/
├── components/         # Reusable React UI Components (Dashboards, Loggers, Charts)
├── public/             # Static assets (PWA icons, manifest, social assets)
├── services/           # APIs & Global Contexts
│   ├── firebase.ts     # Firebase Config & Production Service Layer
│   ├── mockFirebase.ts # Parallel implementation for offline/local development
│   ├── i18n.tsx        # Localization Context
│   └── theme.tsx       # OLED Dark/Light Mode Management
├── types.ts            # Global TypeScript Definitions
├── vite.config.ts      # PWA & Build Pipeline
└── ...
```

---

## 🚀 Getting Started

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18+)
*   Firebase Project (Auth & Firestore)

### Installation
1. `git clone https://github.com/yourusername/vibe-gym.git`
2. `npm install`
3. Setup `.env` (refer to `.env.example`)
4. `npm run dev`

### Mock Mode
For UI/UX development without Firebase, toggle `USE_MOCK = true` in your configuration to use the standalone mock service.

---

## 📄 License
Licensed under the **MIT License**.
