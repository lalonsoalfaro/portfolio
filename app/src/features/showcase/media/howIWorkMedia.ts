import question from '@/assets/how-i-work/01.01.svg'
import constraints from '@/assets/how-i-work/01.02.svg'
import plan from '@/assets/how-i-work/01.03.svg'
import selection from '@/assets/how-i-work/02.01.svg'
import overview from '@/assets/how-i-work/02.02.svg'
import access from '@/assets/how-i-work/03.01.svg'
import type { CardsItem, Media } from '../showcase.types'

function image(src: string, alt: string, width: number, height: number): Media {
  return { type: 'image', src, alt, width, height }
}

export const problemCards: CardsItem['visual']['cards'] = [
  {
    id: 'question', title: 'Necesidad', badge: 'Objetivo',
    media: image(question, 'Una persona junto a un signo de interrogación.', 960, 772),
  },
  {
    id: 'constraints', title: 'Restricciones', badge: 'Análisis',
    media: image(constraints, 'Una persona revisa las condiciones de una lista.', 842, 880),
  },
  {
    id: 'plan', title: 'Solución', badge: 'Plan',
    media: image(plan, 'Una persona organiza los pasos de un diagrama.', 536, 800),
  },
]

export const taskViews = {
  left: image(selection, 'Calendario con un día seleccionado.', 500, 278),
  right: image(overview, 'Panel con una lista de tareas y su progreso.', 500, 283),
}

export const accessView = image(access, 'Ficha de usuario con permisos y opciones de acceso.', 920, 633)
