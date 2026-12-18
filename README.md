# Shubham Shrivastav — Personal Portfolio

<p align="center">
  <img src="docs/screenshots/hero.png" alt="Portfolio hero with Shubham's introduction and retro TV" width="100%">
</p>

<p align="center">
  <a href="https://shubhamshrivastav.dev"><img src="https://img.shields.io/badge/Live_Demo-Visit_Portfolio-12b3a4?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-149eca?style=flat-square&logo=react&logoColor=white" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/GSAP-Animation-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP">
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
</p>

A playful, recruiter-friendly portfolio built with **React, TypeScript, Vite, and Tailwind CSS**. Its light neo-brutalist style pairs a warm cream canvas with thick ink outlines, hard offset shadows, sticker-like labels, and hand-drawn highlight strokes.

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="100%">
      <img src="docs/screenshots/hero.png" alt="Home hero with Hi, I'm Shubham headline and retro TV" width="100%"><br>
      <sub><b>Home</b> — introduction, project and resume links, and a coral retro TV with video.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="100%">
      <img src="docs/screenshots/experience.png" alt="Where I've worked experience cards" width="100%"><br>
      <sub><b>Experience</b> — work history displayed in color-coded cards.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="100%">
      <img src="docs/screenshots/education.png" alt="My journey education timeline" width="100%"><br>
      <sub><b>Education</b> — animated “My journey” timeline with a Replay control.</sub>
    </td>
  </tr>
</table>

---

## 🌟 Key Highlights

- **Light neo-brutalist visual design**: cream `#f5efe2` background, ink `#17140d` outlines, hard offset shadows, sticker-style pills, and marker highlights.
- **Bright accent palette**: teal `#12b3a4`, coral `#ff5b57`, mustard `#ffc531`, violet `#6b5be6`, and sky `#3aa0ff`.
- **Retro TV hero**: a coral television frame plays the hero video and includes playback and sound controls.
- **Animated education journey**: a GSAP timeline draws the education path and offers a Replay button, with reduced-motion support.
- **Interactive projects**: a fanned project stack with keyboard navigation, swipe support, screenshot lightbox, and a reduced-motion list view.
- **Responsive portfolio sections**: Hero, Tech, Projects, Experience, Education, About, and Contact.
- **Contact form**: opens a prefilled email using the visitor's mail application.

---

## 🧭 Sections

| Section | What it shows |
| --- | --- |
| **Hero** | Introduction, project and resume links, and retro TV video |
| **Tech** | Two looping rows of technology cards |
| **Projects** | Interactive project fan, details, tags, screenshots, and project links |
| **Experience** | Work history cards |
| **Education** | Animated education timeline with Replay control |
| **About** | Bio, job interests, and grouped skill chips |
| **Contact** | Contact links and an email-compose form |

---

## 🛠 Tech Stack

- **UI**: [React 18](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- **Build tool**: [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) and project-specific CSS
- **Animation**: [GSAP](https://gsap.com/) for the education journey
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Bricolage Grotesque for display text and DM Sans for body text, loaded from Google Fonts
- **Hosting**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/Shubhamcodeing/portfolio.git
cd portfolio
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. This portfolio does not require environment variables for local development.

### 3. Create a production build

```bash
npm run build
```

---

## 📁 Project Structure

```
├── docs/
│   └── screenshots/               # README screenshots: hero, experience, education
├── public/
│   ├── assets/
│   │   ├── hero-bg.mp4            # Retro TV video
│   │   └── profile.jpg
│   ├── projects/                  # Project images
│   └── Shubham_Shrivastav_CV.pdf
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── EducationJourney.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Nav.tsx
│   │   ├── ProjectArt.tsx
│   │   ├── RetroTV.tsx
│   │   ├── TechMarquee.tsx
│   │   └── Workshops.tsx
│   ├── data/                      # Project, tool, education, and experience content
│   ├── hooks/                     # In-view and scroll progress hooks
│   ├── lib/                       # Shared utilities
│   ├── App.tsx                    # Portfolio section composition
│   ├── index.css                  # Tailwind theme tokens and global styles
│   └── main.tsx                   # React entry point
├── index.html                     # Document metadata and font loading
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚢 Vercel Deployment Guide

1. Push the repository to GitHub.
2. In [Vercel](https://vercel.com/), choose **Add New Project** and import the repository.
3. Keep the detected Vite build settings: build command `npm run build` and output directory `dist`.
4. Deploy. No environment variables are required by the current portfolio source.

The Live Demo badge links to `https://shubhamshrivastav.dev`. Change its link in this README if the portfolio's public domain changes.

---

## 👤 Personal Details & Customization

- Update projects and tools in [`src/data/projects.ts`](src/data/projects.ts) and [`src/data/tools.ts`](src/data/tools.ts).
- Update work history and education in [`src/data/experience.ts`](src/data/experience.ts) and [`src/data/education.ts`](src/data/education.ts).
- Edit section content in [`src/components/`](src/components/).
- Adjust colors, typography, and global styles in [`src/index.css`](src/index.css); display and body fonts are loaded in [`index.html`](index.html).
- Replace the resume at [`public/Shubham_Shrivastav_CV.pdf`](public/Shubham_Shrivastav_CV.pdf).
- Replace the README screenshots in [`docs/screenshots/`](docs/screenshots/) to refresh this page.

---

## 📬 Contact

Open to full-stack and frontend software engineering roles.

Email: [shrivastvshubham@gmail.com](mailto:shrivastvshubham@gmail.com) · GitHub: [Shubhamcodeing](https://github.com/Shubhamcodeing)
# shubhamportfolio.io
