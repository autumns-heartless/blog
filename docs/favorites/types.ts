export interface Favorite {
  id: string
  name: string
  category: string
  date: string
  sharedAt?: string
  status: string
  tags: string[]
  summary: string
  aiSummary?: {
    format?: 'adaptive-v1'
    lead?: string
    points?: string[]
    sections?: { title: string; items: string[]; ordered?: boolean }[]
    advice?: string[]
    what?: string
    why?: string
    how?: string[]
    basis: 'full-text' | 'partial-text'
    generatedAt: string
    sourceHash: string
    sourceKind?:
      | 'article-text'
      | 'post-caption'
      | 'video-caption'
      | 'site-overview'
      | 'project-readme'
      | 'article-images'
      | 'post-images'
    evidence?: { imagesRead: number; imagesTotal?: number; note: string }
    caveat?: string
  }
  note: string
  cover?: string
  sourceCheck?: { httpStatus: number; checkedAt: string }
  coverSource?: {
    kind:
      | 'open-graph'
      | 'twitter'
      | 'schema'
      | 'wechat-card'
      | 'manual'
      | 'article-image'
      | 'topic-photo'
    url: string
    capturedAt: string
    author?: string
    license?: string
    licenseUrl?: string
  }
  presentation?: { embed: 'allowed' | 'blocked' | 'unknown'; reason?: string; checkedAt?: string }
  media?: { kind: 'video'; url: string; poster?: string }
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
