import { problemCards, taskViews, accessView } from './media/howIWorkMedia'
import type { ShowcaseItems } from './showcase.types'

export const showcaseItems: ShowcaseItems = [
  {
    id: 'projects-overview',
    number: '01',
    title: 'Empiezo por el problema',
    description: 'Analizo qué debe lograr el usuario y qué restricciones tiene el sistema. A partir de ahí, traduzco una necesidad concreta en una arquitectura clara y fácil de mantener.',
    visual: {
      kind: 'cards',
      cards: problemCards,
    },
  },
  {
    id: 'product',
    number: '02',
    title: 'Diseño la interfaz para cada tarea',
    description: 'Traduzco cada requerimiento en componentes claros, consistentes y fáciles de usar, reduciendo la fricción visual y cuidando tanto la usabilidad como la respuesta en distintos dispositivos.',
    visual: {
      kind: 'split-ui', left: taskViews.left, right: taskViews.right,
      controls: [],
    },
  },
  {
    id: 'implementation',
    number: '03',
    title: 'Conecto la interfaz con la API',
    description: 'Conecto el cliente con el servidor mediante contratos claros, autenticación y validación de respuestas, asegurando que cada petición y posible error se maneje de forma predecible.',
    visual: {
      kind: 'mockup', frame: 'window', content: accessView, scrollRatio: 0.25,
      notification: { title: 'Acceso por roles', body: 'Cada usuario accede a las funciones que le corresponden.' },
    },
  },
  {
    id: 'architecture',
    number: '04',
    title: 'Separo las responsabilidades',
    description: 'Aíslo la interfaz, las reglas de negocio y la persistencia en módulos separados. Esta estructura reduce dependencias innecesarias y facilita la detección y corrección de errores.',
    stack: ['C#', '.NET', 'SQL Server', 'ADO.NET', 'T-SQL'],
    visual: {
      kind: 'flow',
      nodes: [
        { id: 'ui', label: 'Interfaz de usuario' },
        { id: 'bll', label: 'Lógica de negocio' },
        { id: 'dal', label: 'Acceso a datos' },
        { id: 'db', label: 'SQL Server' },
      ],
    },
  },
]


export const processIntro = {
  number: '01',
  title: '¿Cómo trabajo?',
  description: 'Desde el análisis del problema hasta la validación final, así es como transformo una idea en una aplicación clara, estructurada y mantenible:',
}
