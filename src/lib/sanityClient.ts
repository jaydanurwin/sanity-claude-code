import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: 'i4rlbnq7',
  dataset: 'production',
  useCdn: false,
})

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}

// get all posts
export async function getPosts() {
  // order by publishedAt descending
  const posts = await sanityClient.fetch('*[_type == "post"] | order(publishedAt desc)')
  return posts
}

// get a post by slug
export async function getPostBySlug(slug: string) {
  const post = await sanityClient.fetch(`*[_type == "post" && slug.current == "${slug}" && isPublished == true][0]`)
  return post
}

// get all templates
export async function getAllTemplates() {
  const templates = await sanityClient.fetch(`
    *[_type == "template"] | order(_createdAt desc) {
      _id,
      title,
      slug,
      description,
      categories,
      features,
      gallery[] {
        asset,
        alt,
        caption
      }
    }
  `)
  return templates
}

// get a template by slug
export async function getTemplateBySlug(slug: string) {
  const template = await sanityClient.fetch(`
    *[_type == "template" && slug.current == "${slug}"][0] {
      _id,
      title,
      slug,
      description,
      categories,
      features,
      gallery[] {
        asset,
        alt,
        caption
      }
    }
  `)
  return template
}

// get templates by category
export async function getTemplatesByCategory(category: string) {
  const templates = await sanityClient.fetch(`
    *[_type == "template" && "${category}" in categories] | order(_createdAt desc) {
      _id,
      title,
      slug,
      description,
      categories,
      features,
      gallery[] {
        asset,
        alt,
        caption
      }
    }
  `)
  return templates
}