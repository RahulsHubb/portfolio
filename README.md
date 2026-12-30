# Rahul Dewal — Frontend Engineer Portfolio

A responsive developer portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, featuring a **Neo-Brutalist / Swiss Grid** design system with persistent **Light & Dark mode** support.

**Live Portfolio:** https://rahuldewalportfolio.netlify.app/

---

## Preview

![Portfolio Preview](./public/og-image.png)

---

## About

I'm **Rahul Dewal**, a Frontend Engineer with **5+ years of experience** building scalable, production-grade React applications, multi-role dashboards, and reusable UI systems.

Core focus areas:

- **React & TypeScript** — scalable component architecture and maintainable frontends
- **State & Data Workflows** — Redux, REST APIs, WebSocket real-time features, and complex forms
- **UI Systems** — Tailwind CSS, Material UI (MUI), responsive layouts, and performance optimization
- **Full-Stack Direction** — expanding deeper into Node.js, backend systems, and end-to-end architecture

---

## Featured Projects

### 1. PMP LMS — Learning Management Platform
- **Live:** https://pmponline.co.in
- **Stack:** `React` `TypeScript` `Redux` `MUI` `REST APIs` `AWS S3`
- **Highlights:**
  - Multi-role LMS serving Super Admins, School Admins, Teachers, and Students
  - Dynamic Question Paper Generator, MLP assignments, and student progress tracking
  - Chapter video completion tracking and teacher-triggered workflows
  - Reporting and document export workflows

### 2. HeartWise — Education Platform
- **Live:** https://weareheartwise.in/
- **Stack:** `React` `Tailwind CSS` `JavaScript` `REST APIs`
- **Highlights:**
  - Responsive education-focused interfaces and structured learning content
  - Reusable React components and modular UI sections
  - Performance-focused frontend implementation

### 3. Viliyo — Virtual Training & Collaboration Platform
- **Live:** https://www.viliyo.com/
- **Stack:** `React` `TypeScript` `Redux` `MUI` `REST APIs` `WebSocket`
- **Highlights:**
  - Interactive Case Study, Group Discussion, and Assignment workflows
  - Real-time video calling and live chat powered by WebSockets
  - Calendar-based meeting scheduling and exportable reports

---

## Page Sections

1. **Navbar** — Sticky bordered navigation bar, resume download, and Light/Dark theme toggle
2. **Hero** — Swiss grid backdrop, display headline, experience metrics, and `developer.ts` specimen card
3. **Quick Proof (`01`)** — Key metrics and core technology strip
4. **What I Build (`02`)** — Core frontend engineering capabilities
5. **Featured Work (`03`)** — Browser-framed case studies with highlights and live links
6. **Engineering Approach (`04`)** — Modular 2x2 grid covering architecture and maintainability principles
7. **Experience & Growth (`05`)** — Career timeline across PM Publishers, AHOM Technologies, and Webtech Age
8. **Engineering Toolkit (`06`)** — Categorized frontend, state, tooling, and engineering stack
9. **About (`07`)** — Engineering mindset, current focus dossier, and working principles
10. **CTA / Contact** — Direct email, phone, and availability banner
11. **Footer** — Social links and back-to-top anchor

---

## Design System (Neo-Brutalist / Swiss Grid)

Built with runtime CSS custom properties in [`src/index.css`](./src/index.css) and managed via [`ThemeContext`](./src/context/ThemeContext.tsx) with `localStorage` persistence and a zero-flash inline init script in [`index.html`](./index.html).

| Token | Light Mode (Default) | Dark Mode (`[data-theme="dark"]`) |
|---|---|---|
| **Primary Background** | `#F5F2EB` (Archival Paper) | `#0C0C0E` (Carbon Black) |
| **Secondary Background** | `#EAE5DA` | `#131317` |
| **Card Surface** | `#FFFFFF` | `#18181D` |
| **Primary Text** | `#0B0B0C` (Ink Black) | `#F5F2EB` (Off-White) |
| **Primary Border** | `#0B0B0C` | `#E6E2D8` |
| **Brand Accent** | `#FF4D1C` (Swiss Vermilion) | `#FF5728` |
| **Offset Shadow** | `#0B0B0C` | `#FF5728` |

### Typography
- **Display / Headings:** `Space Grotesk`
- **Body:** `Inter`
- **Code / Indices / Tags:** `JetBrains Mono`

### Visual Language
- Sharp `0px` corners with high-contrast `2px` borders
- Hard offset brutalist shadows with tactile hover translation
- Architectural `48px` Swiss coordinate grid (`bg-swiss-grid`) on primary sections
- Sequential monospaced section kickers (`01 //` through `07 //`)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based UI |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling and CSS variable theme tokens |
| **Vite 8** | Fast dev server and production bundler |
| **Framer Motion** | Entrance and scroll-triggered animations |
| **Lucide React** | Crisp line icons |
| **React Router v7** | Client-side routing setup |

---

## Project Structure

```text
portfolio/
├── public/
│   ├── Rahul_Dewal_Resume5Years.pdf
│   ├── og-image.png
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   └── projects/
│       ├── lms.webp
│       ├── heartWise.webp
│       ├── viliyo.webp
│       ├── shopEasy.webp
│       └── portfolio.webp
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── CTA.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── ProjectCard.tsx
│   │   ├── home/
│   │   │   ├── EngineeringApproach.tsx
│   │   │   ├── EngineeringToolkit.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── FeaturedWork.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── QuickProof.tsx
│   │   │   └── WhatIBuild.tsx
│   │   └── sections/
│   │       ├── About.tsx
│   │       └── Contact.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   └── projects.ts
│   ├── pages/
│   │   └── Home.tsx
│   ├── types/
│   │   └── projectTypes.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check and build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Connect

- **Portfolio:** https://rahuldewalportfolio.netlify.app/
- **GitHub:** https://github.com/rahulshubb
- **LinkedIn:** https://in.linkedin.com/in/rahuldewal33
- **Email:** dewalsuccess@gmail.com
