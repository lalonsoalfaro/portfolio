import source from '@/features/showcase/showcase.data.ts?raw'

// Keep the displayed example in sync with the actual portfolio source.
const lines = source.slice(source.indexOf('nodes: ['), source.indexOf('],', source.indexOf('nodes: [')) + 1)
  .replaceAll('\r', '').split('\n').map(line => line.replace(/^ {6}/, ''))

export function CodeBlock() {
  return <figure>
    <figcaption className="mb-4">Así represento las capas de UrbanSystem en este portfolio.</figcaption>
    <div className="overflow-hidden rounded-control bg-background">
      <div className="border-b px-4 py-3 text-sm font-medium">showcase.data.ts</div>
      <pre role="region" tabIndex={0} aria-label="Nodos del diagrama en TypeScript" className="overflow-x-auto py-4 leading-6">
        <code className="block w-max min-w-full">{lines.map(line =>
          <span key={line} className={line.includes("'dal'") ? 'block bg-mint px-4 text-primary-hover' : 'block px-4'}>
            {line}{'\n'}
          </span>)}</code>
      </pre>
    </div>
  </figure>
}
