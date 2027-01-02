export function SectionHeading({ number, title, description }: {
  number: string; title: string; description?: string
}) {
  return <header className="space-y-3">
    <span className="inline-block font-mono text-xs tracking-wider text-muted-foreground tabular-nums">{number}</span>
    <h2 className="text-heading md:text-heading-lg font-semibold tracking-tight text-balance">{title}</h2>
    {description && <p className="prose-copy">{description}</p>}
  </header>
}
