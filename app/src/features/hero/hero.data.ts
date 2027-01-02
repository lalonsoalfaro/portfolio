import { profile } from '@/data/profile'

export const hero = {
  title: 'Diseño y desarrollo soluciones de software.',
  roles: ['Estudiante de Ingeniería del Software', 'Desarrollador de Software Junior'],
  description: `Construyo soluciones web y de escritorio con React, .NET, Spring Boot y SQL Server, enfocándome en el diseño de bases de datos, el desarrollo de APIs, interfaces frontend claras y pruebas de software que respalden la calidad. Trabajo bajo principios de alta cohesión, bajo acoplamiento y responsabilidad única, uniendo planificación y ejecución técnica para entender cada flujo de extremo a extremo.`,
  primaryCta: { label: 'Ver proyectos', href: '#projects' },
  secondaryCta: { label: 'Ver CV', href: profile.cv },
  expertise: [
    { title: 'Frontend',  detail: 'Interfaces y experiencia de usuario' },
    { title: 'Backend',  detail: 'Lógica de negocio y APIs' },
    { title: 'Datos',  detail: 'Persistencia y consultas' },
    { title: 'Arquitectura', detail: 'Alta cohesión y código mantenible' },
  ],
}
