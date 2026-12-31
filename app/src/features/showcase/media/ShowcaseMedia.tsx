import type { Media } from '../showcase.types'

export function ShowcaseMedia({ media, framed = true }: { media: Media; framed?: boolean }) {
  const imageClass = framed ? 'window' : 'block h-auto w-full'
  if (media.type === 'video') {
    return <img src={media.poster} alt={media.alt} loading="lazy" decoding="async" className={imageClass} />
  }
  return <img src={media.src} width={media.width} height={media.height}
    alt={media.alt} loading="lazy" decoding="async" className={imageClass} />
}
