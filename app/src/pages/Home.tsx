import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/features/hero/Hero'
import { ScrollShowcase } from '@/features/showcase/ScrollShowcase'
import { processIntro, showcaseItems } from '@/features/showcase/showcase.data'
import { Projects } from '@/features/projects/Projects'
import { About } from '@/features/about/About'
import { Contact } from '@/features/contact/Contact'

export default function Home() {
  return <>
    <Navbar />
    <main id="main">
      <Hero />
      <ScrollShowcase items={showcaseItems} intro={processIntro} />
      <Projects />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
}
