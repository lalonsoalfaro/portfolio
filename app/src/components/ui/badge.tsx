export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-badge border border-foreground/10 bg-highlight px-3 py-1.5 font-mono text-xs font-medium tracking-tight text-primary-hover transition-colors duration-200 hover:border-foreground/20">{children}</span>
}
