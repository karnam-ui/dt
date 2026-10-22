# 🤝 SponsorConnect — Event Sponsorship Discovery & Matching Platform

[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router 7](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=feather&logoColor=white)](https://lucide.dev/)

**SponsorConnect** is a modern sponsorship discovery and management platform designed to bridge the gap between event organizers and brand sponsors. It streamlines tier negotiations, proposal submissions, audience demographic reporting, and sponsorship pipeline tracking.

---

## 🌟 Core Features

- **Sponsorship Discovery Hub**: Browse active conferences, hackathons, and community gatherings looking for brand partners.
- **Analytics & Demographics Dashboard**: Track impressions, footfall estimates, conversion rates, and ROI metrics across sponsored events.
- **Tier & Package Customization**: Configure Title, Platinum, Gold, and Custom sponsorship tiers with automated deliverable checklists.
- **Proposal Workflow**: Submit, review, and negotiate sponsorship bids with transparent status indicators.
- **Authentication & Role Management**: Dedicated onboarding workflows for both Event Organizers and Corporate Brand Partners.

---

## 🏛️ Application Architecture

```mermaid
flowchart LR
    A["User / Sponsor"] --> B["React 19 Frontend<br/>(Vite Single Page App)"]
    B --> C["React Router v7"]
    C --> D["/ (Home & Landing Page)"]
    C --> E["/dashboard (Analytics & Management)"]
    C --> F["/login & /signup (Auth Portal)"]
    E --> G["State & Context Providers"]
    G --> H["API Services & Local Storage Cache"]
```

---

## 📁 Project Structure

```
├── public/                 # Static assets and icons
├── src/
│   ├── assets/             # Brand logos and graphic illustrations
│   ├── components/         # Reusable UI widgets (cards, modals, badges)
│   ├── context/            # Global authentication and session state
│   ├── pages/
│   │   ├── Home.jsx        # Landing page with hero, value propositions, and CTA
│   │   ├── Dashboard.jsx   # Metrics overview, active events, and deal pipeline
│   │   ├── Login.jsx       # Authentication portal
│   │   └── Signup.jsx      # Multi-role account registration
│   ├── App.jsx             # Route definitions and layout shell
│   ├── main.jsx            # DOM mounting and root provider tree
│   └── index.css           # Design tokens, gradients, and utility styles
├── package.json
└── vite.config.js
```

---

## 🚀 Quickstart & Setup

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn or pnpm

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/karnam-ui/sponsor-connect.git
cd sponsor-connect
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
npm run preview
```

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
