export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-badge bg-highlight px-3 py-1.5 text-xs font-medium text-primary-hover">{children}</span>
}
