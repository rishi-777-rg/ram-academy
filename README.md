# Rishi Gupta — AI Image & Video Generation Specialist Portfolio

A complete, responsive, dark-cinematic portfolio website built for an **AI Image & Video Generation Specialist Internship applicant**.

![Tech Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)

---

## 🚀 Features & Structure

- **Hero Section**: Dark cinematic layout, badge status, gradient headline, CTAs, and interactive AI orbital graphic.
- **About Section**: Professional copy, Computer Science background, focus areas, and skill tags.
- **Skills Section**: Categorized tools (AI Image, AI Video, Post-Production, Advanced/Technical).
- **Filterable Portfolio**: Interactive project gallery with modal view for detailed workflows & high-res media.
- **How I Create (Workflow)**: 5-step process visualization (Concept → Prompt → Generate → Refine → Deliver).
- **Prompt Engineering**: Visual breakdown of structured prompts with key principles.
- **Video Showcase Reel**: Dedicated video player with custom poster, play/pause controls, and graceful fallback.
- **Resume & Internship CTA**: Download resume button and contact triggers.
- **Contact Section**: Centralized links (Email with 1-click copy, LinkedIn, GitHub).

---

## 📁 Centralized Data & Replacing Assets

### 1. Change Personal Info, Links & Email
All text content, email, LinkedIn, GitHub, and resume links are stored in one file:
`src/data/portfolioData.js`

Open `src/data/portfolioData.js` and edit the top section:
```js
export const personalInfo = {
  name: "Rishi Gupta",
  title: "AI Image & Video Generation Specialist",
  email: "YOUR_EMAIL@gmail.com",          // ← Put your email here
  linkedin: "https://linkedin.com/in/YOUR_LINKEDIN", // ← Put your LinkedIn URL
  github: "https://github.com/YOUR_GITHUB",          // ← Put your GitHub URL
  resumeUrl: "/assets/resume.pdf",        // ← Place resume.pdf in /public/assets/
};
```

### 2. Replacing AI Generated Images
Place your generated images in:
`public/assets/images/`

Existing project image filenames:
- `project-portrait.jpg` (Cinematic AI Portrait)
- `project-product-ad.jpg` (AI Product Advertisement)
- `project-fashion.jpg` (AI Fashion Campaign)
- `project-video.jpg` (Image to Cinematic Video)
- `project-cinematic.jpg` (AI Cinematic Scene)
- `project-transformation.jpg` (Creative AI Transformation)

You can either overwrite these files directly or add new files and update the image paths in `src/data/portfolioData.js`.

### 3. Replacing AI Generated Video
Place your generated video file at:
`public/assets/videos/showcase.mp4`

If you use a different filename or format, update `videoSrc` in `src/data/portfolioData.js`.

---

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run dev server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## 🌐 Deploying to Vercel or Netlify

### Deploying to Vercel:
1. Push this codebase to GitHub.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework Preset: **Vite**
5. Click **Deploy**.

### Deploying to Netlify:
1. Push this codebase to GitHub.
2. Go to [Netlify](https://netlify.com) and select **"Add new site" → "Import an existing project"**.
3. Select your GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy Site**.

---

© 2026 Rishi Gupta. Built with React + Vite + Tailwind CSS.
