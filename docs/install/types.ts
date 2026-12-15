export interface SetupRules {
  root: string
  node: string
  pnpm: string
  packages: Record<
    string,
    {
      id?: string
      folder?: string
      common?: boolean
      location?: boolean
      path?: string
      external?: boolean
      offline?: boolean
      icon?: number
      runtime?: string
    }
  >
}
