# Rosanna Concrete

![App Preview](https://imgix.cosmicjs.com/8ebeebe0-4d2d-11f1-b5bb-d35b1f061902-autopilot-photo-1507003211169-0a1dd7228f2d-1778499348885.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A professional company website for Rosanna Concrete built with Next.js 16 and Cosmic CMS, featuring services, team members, case studies, and client testimonials.

## Features

- 🏠 Modern, responsive homepage with hero section
- 🔧 Detailed services pages with pricing
- 👥 Team member profiles with photos and bios
- 📊 Case studies with challenge/solution/results
- 💬 Client testimonials with star ratings
- 📱 Mobile-first responsive design
- ⚡ Server-side rendering with Next.js 16
- 🎨 Beautiful UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a01beb3a963c4f5f0da2cd1&clone_repository=6a01bfc4a963c4f5f0da2d1b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials."

### Code Generation Prompt

> Build a Next.js application for a company website called "Rosanna Concrete". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless content management
- **React 19** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with bucket configured

### Installation

1. Clone the repository
2. Install dependencies: `bun install`
3. Set environment variables (see `.env.example`)
4. Run dev server: `bun run dev`

## Cosmic SDK Examples

```typescript
// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .depth(1)

// Fetch case study with related service
const { object: caseStudy } = await cosmic.objects
  .findOne({ type: 'case-studies', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app uses four content types from Cosmic: services, team-members, case-studies, and testimonials. All content is fetched server-side using the Cosmic SDK.

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set the environment variables `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform.

<!-- README_END -->