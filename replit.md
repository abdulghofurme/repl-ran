# Portfolio Website

A personal portfolio website for designers and content editors, built with Astro and Sanity CMS.

## Overview

This project is a simple, fast, and non-technical-user friendly portfolio website that allows content editors to:
- Add portfolio works (Banner, Cover, Background, Video categories)
- Upload images easily
- Add video via YouTube/Vimeo URLs
- Write short notes or blog posts

## Tech Stack

- **Framework**: Astro (static-first, SEO-friendly)
- **CMS**: Sanity
- **Styling**: Minimal CSS with mobile-first responsive design

## Project Structure

```
/
├── src/
│   ├── components/     # Reusable UI components
│   ├── layouts/        # Page layouts (BaseLayout.astro)
│   ├── lib/            # Utilities (sanity.ts - client & queries)
│   ├── pages/          # Astro pages
│   │   ├── index.astro        # Home page
│   │   ├── about.astro        # About page
│   │   ├── karya/             # Portfolio pages
│   │   │   ├── index.astro    # Portfolio list
│   │   │   └── [slug].astro   # Work detail
│   │   └── tulisan/           # Blog pages
│   │       ├── index.astro    # Blog list
│   │       └── [slug].astro   # Post detail
│   └── styles/         # Global CSS
├── studio/             # Sanity Studio
│   ├── schemas/        # Content schemas (work, post, videoEmbed)
│   ├── sanity.config.ts
│   └── package.json
└── public/             # Static assets
```

## Sanity Content Models

### Work (Karya)
- title: Judul Karya
- category: Banner, Cover, Background, Video
- year: Tahun
- thumbnail: Gambar Utama
- gallery: Array of images or video embeds
- description: Deskripsi Singkat
- notes: Catatan Pribadi (optional)

### Post (Tulisan)
- title: Judul
- coverImage: Gambar Sampul
- excerpt: Ringkasan
- content: Rich text editor
- publishedAt: Tanggal Terbit

## Environment Variables Required

```
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

## Setup Instructions

1. Create a Sanity project at https://sanity.io/manage
2. Get your Project ID and Dataset name
3. Add environment variables
4. Run the Astro dev server: `npm run dev`
5. Run Sanity Studio: `cd studio && npm run dev`

## GROQ Queries Available

- `getWorks()` - Get all works, sorted by year
- `getLatestWorks(limit)` - Get latest works with limit
- `getWorkBySlug(slug)` - Get single work by slug
- `getWorksByCategory(category)` - Filter works by category
- `getPosts()` - Get all posts, sorted by date
- `getPostBySlug(slug)` - Get single post by slug

## User Preferences

- Indonesian language labels in Sanity Studio (Karya, Tulisan)
- Minimal, clean UI with neutral typography
- Mobile-first responsive design
- No heavy animations
