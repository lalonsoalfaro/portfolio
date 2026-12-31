import { profile } from '@/data/profile'

export const hero = {
  title: 'Diseño y desarrollo soluciones de software.',
  roles: ['Estudiante de Ingeniería del Software', 'Desarrollador de Software Junior'],
  description: `Estudio Ingeniería del Software en ${profile.location}. Desarrollo aplicaciones web y de escritorio con React, .NET y SQL Server.`,
  primaryCta: { label: 'Ver proyectos', href: '#projects' },
  secondaryCta: { label: 'Ver CV', href: profile.cv },
  expertise: [
    { title: 'Frontend', stack: 'React y JavaScript', detail: 'Interfaces y experiencia de usuario' },
    { title: 'Backend', stack: 'C# y .NET', detail: 'Lógica de negocio y APIs' },
    { title: 'Datos', stack: 'SQL Server', detail: 'Persistencia y consultas' },
  ],
}
