export type Artwork = {
  src: string
  alt: string
  kind: 'illustration' | 'screenshot' | 'redacted'
  width: number
  height: number
  thumbnail?: string
}
export type Shot = Artwork & {
  id: string
  title: string
  platform?: string
  caption: string
  technicalNote?: string
}
export type Metric = {
  label: string
  before?: number | null
  after: number
  unit: string
  scope: string
  measuredAt?: string
  evidence: string
}
export type Step = {
  stage: string
  date?: string
  title: string
  story: string
  decisions?: string[]
  pitfalls?: string[]
  technicalNote?: string
  imageIds?: string[]
}
export type Analysis = { phenomenon: string; analysis: string; solution: string; result: string }
export type Material = { diagrams?: Artwork[]; code?: string[]; verification?: string[] }
export type Challenge = {
  id: string
  title: string
  plain: Analysis
  technical?: Analysis & Material
  imageIds?: string[]
}
type Choice = {
  topic: string
  context?: string
  plainSummary: string
  candidates: { name: string; pros: string[]; cons: string[]; rejectedReason?: string }[]
  selected: string
  reason: string
  cost?: string
}
type Chapter = Material & {
  type: string
  title: string
  body: string
  steps?: string[]
  items?: string[]
  table?: { headers: string[]; rows: string[][] }
}
export type Content = {
  overview: {
    problem?: string
    users?: string[]
    solution?: string
    outcome?: string
    metrics?: Metric[]
  }
  gallery: { items: Shot[] }
  timeline: { items: Step[] }
  tradeoffs: { items: Choice[] }
  challenges: { items: Challenge[] }
  highlights: {
    items: {
      type: string
      title: string
      description: string
      metric?: Metric
      evidence?: string
    }[]
  }
  technical: { sections: Chapter[] }
  retrospective: Partial<
    Record<'workedWell' | 'limitations' | 'lessons' | 'ifRestart' | 'nextSteps', string[]>
  >
}
export type Block = {
  [K in keyof Content]: {
    id: string
    type: K
    title: string
    description?: string
    audience?: 'general' | 'technical' | 'both'
    defaultCollapsed?: boolean
    data: Content[K]
  }
}[keyof Content]
export type Project = {
  id: string
  title: string
  subtitle?: string
  category: string
  summary: string
  value: string
  cover: Artwork
  role?: string
  responsibilities?: string[]
  period?: { start?: string | null; end?: string | null } | null
  status?: string | null
  platforms?: string[]
  stack: string[]
  tags?: string[]
  featured?: boolean
  order?: number
  links: {
    type: 'demo' | 'repository' | 'article' | 'video' | 'document'
    label: string
    url: string
  }[]
  blocks: Block[]
  preview?: boolean
}
export function asset(id: string, file: string) {
  return '/assets/projects/' + id + '/' + file
}
export function hasContent(block: Block) {
  if (block.type === 'overview' || block.type === 'retrospective')
    return Object.values(block.data).some((value) => value?.length)
  if (block.type === 'technical') return block.data.sections.length > 0
  return block.data.items.length > 0
}
export const mediaLabels = {
  illustration: '界面示意图',
  screenshot: '项目截图',
  redacted: '脱敏截图',
}
