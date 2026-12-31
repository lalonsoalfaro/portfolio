import { SectionHeading } from '@/components/shared/SectionHeading'
import { projects } from './projects.data'
import { ProjectCase } from './ProjectCase'

export function Projects() {
  return <section id="projects" className="bg-cream py-section">
    <div className="wrap grid gap-16">
      <SectionHeading number="02" title="Proyectos seleccionados"
        description="Tres aplicaciones para explorar cómo trabajo con interfaces, datos y reglas de negocio." />
      {projects.map(project => <ProjectCase key={project.id} project={project} />)}
    </div>
  </section>
}
