# Digital Surfers - Creative Digital Agency

![App Preview](https://imgix.cosmicjs.com/80abe5a0-410f-11f1-a38f-0b243d9b9edc-autopilot-photo-1487412720507-e7ab37603c6f-1777167026414.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive Next.js website for Digital Surfers - a creative digital agency. Built with Next.js 16, TypeScript, Tailwind CSS, and powered by Cosmic CMS.

## Features

- 🎨 Modern, bold design with smooth animations
- 📱 Fully responsive layout
- 🚀 Server-side rendering for optimal performance
- 💼 Services showcase with pricing
- 🎯 Portfolio/projects gallery with case studies
- 👥 Team member profiles with social links
- ⭐ Client testimonials with star ratings
- 🔍 SEO optimized

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69ed6a451e8a2f676e820869&clone_repository=69ed6b641e8a2f676e8208a8)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a creative agency website with portfolio work, services, team members, and client testimonials.
>
> User instructions: A digital agency with services, projects, pricing, testimonials."

### Code Generation Prompt

> Build a Next.js application for a company website called "Digital Surfers". The content is managed in Cosmic CMS with the following object types: services, projects, team-members, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A digital agency with services, projects, pricing, testimonials.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless content management
- **Bun** - Fast package management

## Getting Started

### Prerequisites

- Bun installed on your machine
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all services
const response = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch single project with related services
const project = await cosmic.objects
  .findOne({ type: 'projects', slug: 'project-slug' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with four Cosmic object types:
- **Services** - Agency services with pricing
- **Projects** - Portfolio work with galleries
- **Team Members** - Staff profiles
- **Testimonials** - Client reviews with ratings

Visit the [Cosmic docs](https://www.cosmicjs.com/docs) for more information.

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

### Netlify
1. Connect your repository
2. Set build command: `bun run build`
3. Add environment variables
4. Deploy
<!-- README_END -->