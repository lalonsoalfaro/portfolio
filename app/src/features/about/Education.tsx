import { ArrowUpRight } from 'lucide-react'
import { certificationsData, educationData } from './about.data'

export function Education() {
  return <div id="education" className="mt-8">
    <h3 className="text-heading-sm">Formación</h3>
    <p className="mt-3 font-medium">{educationData[0].institution}</p>
    {educationData.map(item => <p key={item.level} className="text-muted-foreground">{item.level}</p>)}
    <h3 className="mt-8 text-heading-sm">Certificaciones</h3>
    <p className="my-3 text-muted-foreground">{certificationsData[0].institution}</p>
    {certificationsData.map(cert => <a key={cert.file} href={cert.file} target="_blank" rel="noopener noreferrer"
      className="group flex items-center justify-between gap-2 border-t py-3 transition-colors duration-200 hover:border-foreground/30 hover:underline">
      {cert.title}<ArrowUpRight aria-hidden className="shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} />
    </a>)}
  </div>
}
