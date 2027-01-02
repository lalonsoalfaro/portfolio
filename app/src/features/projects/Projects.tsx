import { SectionHeading } from '@/components/shared/SectionHeading'
import { projects } from './projects.data'
import { ProjectCase } from './ProjectCase'
import { PortfolioFlip } from './PortfolioFlip'

export function Projects() {
  return <section id="projects" className="bg-background py-section">
    <div className="wrap grid gap-16">
      <SectionHeading number="02" title="Proyectos seleccionados"
        description="Dos aplicaciones robustas creadas para resolver necesidades reales, cuidando cada capa desde la interfaz hasta la persistencia y las pruebas:" />
      {projects.map(project => <ProjectCase key={project.id} project={project} />)}
      <PortfolioFlip />
    </div>
  </section>
}
