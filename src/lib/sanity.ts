import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || '';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

export const isSanityConfigured = projectId && projectId !== 'your-project-id';

export const client = createClient({
  projectId: projectId || 'placeholder',
  dataset,
  useCdn: true,
  apiVersion: '2024-01-01',
});

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export interface Work {
  _id: string;
  title: string;
  slug: { current: string };
  category: 'Banner' | 'Cover' | 'Background' | 'Video';
  year: number;
  thumbnail: SanityImageSource;
  gallery: GalleryItem[];
  description?: string;
  notes?: string;
}

export interface GalleryItem {
  _type: 'image' | 'videoEmbed';
  _key: string;
  asset?: { _ref: string };
  url?: string;
  thumbnail?: SanityImageSource;
}

export interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  coverImage?: SanityImageSource;
  excerpt?: string;
  content: any[];
  publishedAt: string;
}

export async function getWorks(): Promise<Work[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(`
      *[_type == "work"] | order(year desc, _createdAt desc) {
        _id,
        title,
        slug,
        category,
        year,
        thumbnail,
        description
      }
    `);
  } catch {
    return [];
  }
}

export async function getLatestWorks(limit = 9): Promise<Work[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(`
      *[_type == "work"] | order(year desc, _createdAt desc)[0...$limit] {
        _id,
        title,
        slug,
        category,
        year,
        thumbnail,
        description
      }
    `, { limit });
  } catch {
    return [];
  }
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(`
      *[_type == "work" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        category,
        year,
        thumbnail,
        gallery,
        description,
        notes
      }
    `, { slug });
  } catch {
    return null;
  }
}

export async function getWorksByCategory(category: string): Promise<Work[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(`
      *[_type == "work" && category == $category] | order(year desc, _createdAt desc) {
        _id,
        title,
        slug,
        category,
        year,
        thumbnail,
        description
      }
    `, { category });
  } catch {
    return [];
  }
}

export async function getPosts(): Promise<Post[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(`
      *[_type == "post"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        coverImage,
        excerpt,
        publishedAt
      }
    `);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(`
      *[_type == "post" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        coverImage,
        excerpt,
        content,
        publishedAt
      }
    `, { slug });
  } catch {
    return null;
  }
}

export function getVideoEmbedUrl(url: string): string | null {
  const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (youtubeMatch) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
  }
  
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }
  
  return null;
}
