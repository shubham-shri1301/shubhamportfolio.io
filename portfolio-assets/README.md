# Shubham Shrivastav — Personal Portfolio

<p align="center">
  <img src="docs/screenshots/hero.png" alt="Shubham Shrivastav portfolio — hero section" width="100%">
</p>

<p align="center">
  <a href="https://shubhamshrivastav.dev"><img src="https://img.shields.io/badge/Live_Demo-shubhamshrivastav.dev-F7C548?style=for-the-badge&logo=vercel&logoColor=black" alt="Live Demo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion">
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
</p>

A playful, production-ready developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**. It has a light, neo-brutalist look: cream background, thick black outlines, hard offset shadows, sticker-style labels and hand-drawn highlight strokes behind headline words.

---

## 📸 Screenshots

<table>
  <tr>
    <td width="100%" align="center">
      <img src="docs/screenshots/hero.png" alt="Hero section" width="100%"><br>
      <sub><b>Hero</b> — intro, call-to-action buttons and the retro TV video</sub>
    </td>
  </tr>
  <tr>
    <td width="100%" align="center">
      <img src="docs/screenshots/experience.png" alt="Experience section" width="100%"><br>
      <sub><b>Experience</b> — work history as bold, color-coded cards</sub>
    </td>
  </tr>
  <tr>
    <td width="100%" align="center">
      <img src="docs/screenshots/education.png" alt="Education timeline" width="100%"><br>
      <sub><b>Education</b> — animated "My journey" timeline with a Replay button</sub>
    </td>
  </tr>
</table>

---

## 🌟 Key Highlights

- **Neo-brutalist design**: cream base, thick black borders, hard offset shadows, pill-shaped section labels and a yellow / teal / indigo / coral accent palette.
- **Retro TV hero**: the intro video plays inside a hand-built coral TV with channel tag, mute and pause controls.
- **Animated education timeline**: a wavy path that draws itself from 2018 to what's next, with a **Replay** button.
- **Complete portfolio flow**: Home, Tech, Projects, Experience, Education, About and Contact sections, with a sticky navbar and a **Hire me** call-to-action.
- **Production case study**: LeadPilot, an AI-assisted CRM for missed-lead recovery.
- **Validated contact form**: client and server validation with **Zod**, routed through `/api/contact` and sent with **Resend** (it logs to the console locally if no API key is set).
- **Single source of truth**: all profile facts, social links, projects and work history live in [`src/lib/data.ts`](src/lib/data.ts).
- **Responsive**: built mobile-first for phone, tablet, laptop and desktop screens.

---

## 🧭 Sections

| Section | What it shows |
| --- | --- |
| **Home** | Headline, short intro, View Projects and Resume buttons, retro TV video |
| **Tech** | Skills grouped by category |
| **Projects** | LeadPilot case study and other shipped projects |
| **Experience** | Nexius Tech, Freelance and Vibrant Ideas |
| **Education** | 12th Science, B.Tech in CSE, certifications and what's next |
| **About** | Bio and core fundamentals |
| **Contact** | Copyable contact info and a validated form |

---

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Validation**: [Zod](https://zod.dev/)
- **Email Service**: [Resend](https://resend.com/)
- **Hosting**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Shubhamcodeing/portfolio.git
cd portfolio
npm install
```

### 2. Configure Environment Variables

Duplicate `.env.example` to create your local `.env.local` file:

```bash
cp .env.example .env.local
```

Open `.env.local` and configure your API keys:

```env
# Resend API Key (Optional for local testing; form logs to console if omitted)
RESEND_API_KEY=re_your_api_key_here

# Destination email for form submissions
CONTACT_EMAIL_TO=shrivastvshubham@gmail.com

# Verified sender email in Resend
CONTACT_EMAIL_FROM=onboarding@resend.dev

# Public domain URL (used for OpenGraph and sitemap generation)
NEXT_PUBLIC_SITE_URL=https://shubhamshrivastav.dev
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
├── docs/
│   └── screenshots/           # README images (hero, experience, education)
├── public/
│   ├── favicon.ico
│   └── resume.pdf             # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/       # Route Handler for contact emails
│   │   ├── globals.css        # Theme tokens and global styles
│   │   ├── layout.tsx         # Root layout, fonts and SEO
│   │   ├── page.tsx           # Assembled single-page portfolio
│   │   ├── robots.ts          # Search engine bot rules
│   │   └── sitemap.ts         # Automated XML sitemap
│   ├── components/            # Navbar, Hero, TechStack, Projects,
│   │                          # Experience, Education, About, Contact, Footer
│   └── lib/
│       ├── data.ts            # Single source of truth for all content
│       └── validations.ts     # Zod schema shared by client & server
└── .env.example
```

---

## 🚢 Vercel Deployment Guide

1. Push your project to your GitHub repository:
   ```bash
   git add .
   git commit -m "feat: complete developer portfolio"
   git push origin main
   ```
2. Navigate to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. In **Environment Variables**, add:
   - `RESEND_API_KEY`: Your live Resend API key.
   - `CONTACT_EMAIL_TO`: `shrivastvshubham@gmail.com`
   - `CONTACT_EMAIL_FROM`: Your verified domain email or `onboarding@resend.dev`
   - `NEXT_PUBLIC_SITE_URL`: Your live domain (e.g. `https://your-portfolio.vercel.app`)
5. Click **Deploy**. Vercel will build and host your portfolio with global edge caching.

---

## 👤 Personal Details & Customization

To customize any text, project highlights, or links:
1. Open [`src/lib/data.ts`](src/lib/data.ts)
2. Replace your resume in [`public/resume.pdf`](public/resume.pdf)
3. Update project demo URLs when your live deployments go live
4. To refresh the README images, replace the files in [`docs/screenshots/`](docs/screenshots/)

---

## 📬 Contact

Open to full-stack and frontend software engineering roles (SDE).
Email: [shrivastvshubham@gmail.com](mailto:shrivastvshubham@gmail.com) · GitHub: [Shubhamcodeing](https://github.com/Shubhamcodeing)
