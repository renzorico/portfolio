import profileData from '@/content/profile.json'

export type Profile = {
  name: string
  title: string
  tagline: string
  location: string
  links: {
    github: string
    linkedin: string
    email: string
  }
  bio: string
}

const links = (profileData.links ?? {}) as Record<string, string>

export const profile: Profile = {
  name: profileData.name ?? '',
  title: profileData.title ?? '',
  tagline: profileData.tagline ?? '',
  location: profileData.location ?? '',
  links: {
    github: links.github ?? '',
    linkedin: links.linkedin ?? '',
    email: links.email ?? '',
  },
  bio: profileData.bio ?? '',
}
