import type { Language } from './i18n'

export type LocalizedText = Record<Language, string>

export type ProjectCategory = 'web' | 'mobile'

export type CoverTheme = 'green' | 'peach' | 'dark'

export type ProjectImage = {
  src: string
  alt: LocalizedText
}

export type Project = {
  id: string
  category: ProjectCategory
  name: string
  coverTitle: string
  theme: CoverTheme
  image?: ProjectImage
  platform: LocalizedText
  description: LocalizedText
  technologies: string[]
  githubUrl?: string
}