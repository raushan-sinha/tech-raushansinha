# AI Portfolio Portfolio

Personal portfolio website of **Raushan Kumar Sinha**, a Frontend Developer from India. Built with **Next.js**, **TypeScript** and **Tailwind CSS**.

## About the Portfolio

A single-page, responsive portfolio that showcases who I am, what I build, and how to reach me.

### Sections

- **Hero** – Profile picture, full name, title (Frontend Developer), country, time zone and social links.
- **About** – Short introduction, education and career goals.
- **Skills** – JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, REST APIs, Git/GitHub and more.
- **Projects** – Three featured projects, each with a live link:
  - **DevDigest** – Developer-centric news, AI and jobs platform.
  - **DevForage** – Learning Management System for developers.
  - **Jarurat Care** – Patient record management system.
- **Contact** – Email, LinkedIn, GitHub and other links.
- **AI Chat Widget** – "Ask about Raushan" bot powered by the Gemini API that answers questions about my profile and projects.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Gemini API (AI chat widget)
- ESLint
- Deployed on Vercel

## Folder Structure

```
.
├── AGENTS.md          # Instructions for AI coding agents
├── README.md          # Project documentation
├── app/               # Next.js App Router (pages, layouts, API routes)
├── components/        # Reusable UI and section components
├── data/              # Static content (projects, skills, profile info)
├── lib/               # Helper functions and utilities
├── public/            # Static assets (images, icons, resume)
├── types/             # Shared TypeScript types
├── eslint.config.mjs  # ESLint configuration
├── next.config.ts     # Next.js configuration
├── next-env.d.ts      # Next.js TypeScript declarations
├── package.json       # Dependencies and scripts
├── package-lock.json  # Locked dependency versions
├── tsconfig.json      # TypeScript configuration
└── node_modules/      # Installed packages (not committed)
```