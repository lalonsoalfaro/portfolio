import rutaPreview from '@/assets/projects/ruta-estelar/portada-500.webp'
import urbanPreview from '@/assets/projects/urban-system/inicio-500.webp'
import matchPreview from '@/assets/projects/match-pet/catalogo-500.webp'
import detail from '@/assets/projects/ruta-estelar/detalle.webp'
import { matchPet, projects, rutaEstelar as ruta, urbanSystem as urban } from '@/features/projects/projects.data'
import { hero } from '@/features/hero/hero.data'
import type { Media, ShowcaseItems } from './showcase.types'

const contactCta = { label: 'Contactar', href: '#contact' }

export const showcaseItems: ShowcaseItems = [
  {
    id: 'projects-overview',
    number: '01',
    title: 'Empiezo por el problema',
    description: 'Reservar una visita, administrar un condominio o encontrar una mascota. Cada proyecto empieza por identificar qué necesita hacer la persona que lo usa.',
    primaryCta: hero.primaryCta,
    secondaryCta: hero.secondaryCta,
    visual: {
      kind: 'cards',
      cards: projects.map(({ id, title, media, technologies }) => ({
        id, title, media, badge: technologies[0],
      })),
    },
  },
  {
    id: 'product',
    number: '02',
    title: 'Diseño la interfaz para cada tarea',
    description: 'En Ruta Estelar, el visitante necesita organizar una visita. En UrbanSystem, el administrador trabaja con los datos de un condominio. Cada interfaz da prioridad a una tarea distinta.',
    primaryCta: { label: 'Ver Ruta Estelar', href: '#' + ruta.id },
    secondaryCta: { label: 'Ver UrbanSystem', href: '#' + urban.id },
    visual: {
      kind: 'split-ui', left: ruta.media, right: urban.media,
      controls: ['Aplicación web', 'Aplicación de escritorio'],
    },
  },
  {
    id: 'implementation',
    number: '03',
    title: 'Conecto la interfaz con la API',
    description: 'En Ruta Estelar, React presenta las opciones de reserva. La aplicación se comunica con una API REST y usa JWT para identificar al usuario.',
    primaryCta: { label: 'Ver código', href: ruta.repository },
    secondaryCta: { label: 'Ver proyecto', href: '#' + ruta.id },
    stack: ruta.technologies,
    visual: {
      kind: 'mockup', frame: 'window', content: { ...ruta.media, src: detail, width: 920, height: 633 }, scrollRatio: 0.25,
      notification: { title: 'Acceso por roles', body: 'Cada usuario accede a las funciones que le corresponden.' },
    },
  },
  {
    id: 'architecture',
    number: '04',
    title: 'Separo las responsabilidades',
    description: 'En UrbanSystem, la interfaz delega las reglas de negocio en una capa independiente. Otra capa se ocupa de consultar y guardar los datos en SQL Server.',
    primaryCta: { label: 'Ver arquitectura', href: '#' + urban.id },
    secondaryCta: contactCta,
    stack: urban.technologies,
    visual: {
      kind: 'flow',
      nodes: [
        { id: 'ui', label: 'Interfaz de usuario' },
        { id: 'bll', label: 'Lógica de negocio' },
        { id: 'dal', label: 'Acceso a datos', detail: 'ADO.NET' },
        { id: 'db', label: 'SQL Server', detail: 'Procedimientos almacenados' },
      ],
    },
  },
]


export const processIntro = {
  number: '01',
  title: 'Cómo trabajo',
  description: 'Desde la primera tarea del usuario hasta la estructura de la base de datos, estas son las decisiones que tomo al desarrollar una aplicación.',
}

// Both desktop scenes reuse the same small images. Stacked views keep the originals.
const previews = new Map<Media, Media>([
  [ruta.media, { ...ruta.media, src: rutaPreview, width: 500, height: 278 }],
  [urban.media, { ...urban.media, src: urbanPreview, width: 500, height: 283 }],
  [matchPet.media, { ...matchPet.media, src: matchPreview, width: 500, height: 416 }],
])

export function previewFor(media: Media) {
  return previews.get(media) ?? media
}
