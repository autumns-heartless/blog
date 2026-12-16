export interface Favorite {
  id: string
  name: string
  category: string
  date: string
  status: string
  tags: string[]
  summary: string
  note: string
  cover?: string
  links: { label: string; url: string }[]
  type?: 'tool' | 'project' | 'article' | 'video' | 'inspiration'
  platform?: string
  author?: string
  originalUrl?: string
  publishedAt?: string
  modifiedAt?: string
  highlights?: string[]
  readingNotes?: string
  starred?: boolean
  archived?: boolean
  lastViewedAt?: string
  metrics?: { views?: number; likes?: number; comments?: number; capturedAt?: string }
  backup?: {
    ref?: string
    status: 'saved' | 'partial' | 'link-only'
    capturedAt?: string
    text?: string
    images?: { src: string; alt?: string }[]
    message?: string
    sourceUrl?: string
  }
}

export interface Collection {
  tip: { intro: string; command: string; description: string }
  favorites: Favorite[]
}
