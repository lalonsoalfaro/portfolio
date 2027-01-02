import { BookOpen, Boxes, Database, KeyRound, Waypoints } from 'lucide-react'
import home from '@/assets/projects/datacenter/Home Macbook Air 13.png'
import mobile from '@/assets/projects/datacenter/Home iPhone 18 Pro.png'
import login from '@/assets/projects/datacenter/Login Safari Laptop.png'
import orders from '@/assets/projects/datacenter/Ordenes Safari Laptop.png'
import dashboard from '@/assets/projects/datacenter/Dashboard Safari Laptop.png'
import campus from '@/assets/projects/reservas-utn/Login Macbook Air 13.png'
import phone from '@/assets/projects/reservas-utn/Home iPhone 18 Pro.png'
import labs from '@/assets/projects/reservas-utn/Laboratorios Safari Laptop.png'
import bookings from '@/assets/projects/reservas-utn/Reservas Safari Laptop.png'
import chatbot from '@/assets/projects/reservas-utn/Chatbot Safari Laptop.png'
import type { Project } from './projects.types'

export const technologies = {
  'C#': 'csharp-plain',
  '.NET Core 10': 'dotnetcore-plain',
  'EF Core 10': Database,
  'SQL Server': 'microsoftsqlserver-plain',
  React: 'react-original',
  'OpenID Connect / Google OAuth': KeyRound,
  Mapster: Waypoints,
  Scalar: BookOpen,
  Java: 'java-plain',
  'Spring Boot': 'spring-original',
  JavaScript: 'javascript-plain',
  Docker: 'docker-plain',
  Testcontainers: Boxes,
  Playwright: 'playwright-plain',
  Vitest: 'vitest-plain',
  'Azure DevOps': 'azuredevops-plain',
  TypeScript: 'typescript-plain',
  'Tailwind CSS': 'tailwindcss-original',
}

const frontend = ['React', 'JavaScript', 'Tailwind CSS'] as const

export const projects: Project[] = [
  {
    id: 'datacenter',
    title: 'DataCenter',
    description: 'ERP y sistema de gestión de mantenimiento (CMMS) para servidores, switches, firewalls, UPS y repuestos. Permite seguir los estados y costos de órdenes preventivas, correctivas, de emergencia y de actualización. El panel ejecutivo reúne alertas de mantenimiento por horas de uso y de stock mínimo. Admite acceso local y con Google OAuth mediante OpenID Connect.',
    repository: null, // TODO: añadir la URL del repositorio Git de DataCenter.
    stack: ['C#', '.NET Core 10', 'EF Core 10', 'SQL Server', ...frontend, 'OpenID Connect / Google OAuth', 'Mapster', 'Scalar'],
    shots: [
      { src: home, caption: 'Página principal en escritorio' },
      { src: mobile, caption: 'Inicio en móvil' },
      { src: login, caption: 'Acceso local y con Google' },
      { src: orders, caption: 'Órdenes de mantenimiento' },
      { src: dashboard, caption: 'Panel ejecutivo, alertas y stock bajo' },
    ],
  },
  {
    id: 'reservas-utn',
    title: 'Reservas UTN',
    description: 'Plataforma de reservas de laboratorios de la UTN en tiempo real. Permite consultar la disponibilidad por edificio y franja horaria, habilitar laboratorios o marcarlos fuera de servicio y gestionar o cancelar reservas sin solapar horarios. Un asistente virtual con recuperación aumentada (RAG) responde preguntas a partir del reglamento de reservas de la UTN.',
    repository: 'https://dev.azure.com/UTN-Laboratorios-ISW622/Sistema-Reservas-Laboratorios/_git/sistema-laboratorios',
    stack: ['Java', 'Spring Boot', 'SQL Server', ...frontend, 'Docker', 'Testcontainers', 'Playwright', 'Vitest', 'Azure DevOps'],
    shots: [
      { src: campus, caption: 'Acceso institucional en escritorio' },
      { src: phone, caption: 'Inicio en móvil' },
      { src: labs, caption: 'Catálogo y disponibilidad de laboratorios' },
      { src: bookings, caption: 'Administración de reservas' },
      { src: chatbot, caption: 'Asistente virtual y reglamento de reservas' },
    ],
  },
]
