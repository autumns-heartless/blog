export interface Collection {
  tip: { intro: string; command: string; description: string }
  favorites: {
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
  }[]
}
