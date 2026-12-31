export type Project = {
  id: string
  title: string
  description: string
  technologies: [string, string?, string?, string?, string?]
  media: { type: 'image'; src: string; alt: string; width: number; height: number }
} & ({ repository: string; demo?: string } | { demo: string; repository?: string })
