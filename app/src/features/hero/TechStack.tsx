import { stackCategories, qaCategory, type Technology } from './stack.data'

function TechnologyLogo({ tech }: { tech: Technology }) {
  return (
    <div
      className="group relative flex flex-col items-center gap-2 min-w-[64px] rounded-control [@media(hover:none)]:max-w-20"
      tabIndex={0}
      role="img"
      aria-label={tech.name}
    >
      <div aria-hidden="true" className="w-10 h-10 flex items-center justify-center overflow-hidden motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
        {'icon' in tech ? (
          <i className={`devicon-${tech.icon} colored`} style={{ fontSize: '32px', lineHeight: 1 }} />
        ) : (
          <img
            alt=""
            src={tech.image}
            width={32}
            height={32}
            loading="lazy"
            style={{ width: '32px', height: '32px', objectFit: 'contain' }}
          />
        )}
      </div>
      <span aria-hidden="true" className="text-xs text-center font-medium text-muted-foreground [overflow-wrap:anywhere] motion-safe:transition-opacity [@media(hover:hover)]:absolute [@media(hover:hover)]:top-full [@media(hover:hover)]:mt-1 [@media(hover:hover)]:left-1/2 [@media(hover:hover)]:-translate-x-1/2 [@media(hover:hover)]:whitespace-nowrap [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        {tech.name}
      </span>
    </div>
  )
}

export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="rounded-media bg-surface p-4 lg:px-3 pt-8 md:pt-10">
      <h2 id="stack-title" className="mb-8 text-heading max-[360px]:text-[32px] md:text-heading-lg">Stack tecnológico</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {stackCategories.map(category => (
          <article key={category.title} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-6">
            <h3 className="mb-5 text-center text-subheading">{category.title}</h3>
            <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(64px,1fr))] content-center gap-x-2 gap-y-6 lg:grid-cols-3">
              {category.items.map(tech => <TechnologyLogo key={tech.name} tech={tech} />)}
            </div>
          </article>
        ))}
      </div>
      <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6">
        <h3 className="text-center text-subheading">{qaCategory.title}</h3>
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-6 mt-6">
          {qaCategory.items.map(tech => <TechnologyLogo key={tech.name} tech={tech} />)}
        </div>
      </div>
    </section>
  )
}
