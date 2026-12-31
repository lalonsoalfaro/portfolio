import ruta from '@/assets/projects/ruta-estelar/portada.webp'
import urban from '@/assets/projects/urban-system/inicio.webp'
import match from '@/assets/projects/match-pet/catalogo.webp'
import type { Project } from './projects.types'

export const rutaEstelar = {
  id: 'ruta-estelar',
  title: 'Ruta Estelar',
  description: 'Sistema de reservas para un observatorio astronómico. La interfaz se comunica con una API REST y utiliza JWT para gestionar el acceso según el rol del usuario.',
  technologies: ['React', 'JavaScript', 'Tailwind CSS', 'JWT', 'REST API'],
  media: { type: 'image', src: ruta, width: 1138, height: 633, alt: 'Portada de Ruta Estelar con un telescopio y la opción de reservar una visita.' },
  repository: 'https://github.com/lalonsoalfaro/RutaEstelar',
} satisfies Project

export const urbanSystem = {
  id: 'urban-system',
  title: 'UrbanSystem',
  description: 'Aplicación de escritorio para administrar condominios. Separa la interfaz, las reglas de negocio y el acceso a SQL Server mediante ADO.NET y procedimientos almacenados.',
  technologies: ['C#', '.NET', 'SQL Server', 'ADO.NET', 'T-SQL'],
  media: { type: 'image', src: urban, width: 1200, height: 679, alt: 'Menú de UrbanSystem con accesos a propiedades, reservas, visitas y reportes.' },
  repository: 'https://git.isw.utn.ac.cr/lalonsoalfaro/isw-524_urban_system',
} satisfies Project

export const matchPet = {
  id: 'match-pet',
  title: 'MatchPet',
  description: 'Sitio web para un refugio de perros y gatos. JavaScript actualiza la interfaz mediante el DOM y conserva datos en el navegador con localStorage.',
  technologies: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
  media: { type: 'image', src: match, width: 1125, height: 935, alt: 'Catálogo de MatchPet con filtros por especie, ubicación y tamaño.' },
  demo: 'https://lalonsoalfaro.github.io/MatchPet/',
} satisfies Project

export const projects = [rutaEstelar, urbanSystem, matchPet]

