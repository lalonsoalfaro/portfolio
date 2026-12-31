export function SectionHeading({ number, title, description }: {
  number: string; title: string; description?: string
}) {
  return <header className="space-y-3">
    <span className="text-muted-foreground tabular-nums">{number}</span>
    <h2 className="text-heading md:text-heading-lg text-balance">{title}</h2>
    {description && <p className="prose-copy">{description}</p>}
  </header>
}
