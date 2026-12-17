export interface JournalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] }
  code?: { language: string; text: string }
}

export interface JournalArticle {
  slug: string
  number: number
  title: string
  date: string
  summary: string
  sections: JournalSection[]
}

export interface Journal {
  title: string
  description: string
  updatedAt: string
  articles: JournalArticle[]
}
