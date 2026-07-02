import { Navigation } from '@/components/Navigation'
import { GrainOverlay } from '@/components/GrainOverlay'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Skills } from '@/components/Skills'
import { Work } from '@/components/Work'
import { Education } from '@/components/Education'
import { Writing } from '@/components/Writing'
import { Speaking } from '@/components/Speaking'
import { Contact } from '@/components/Contact'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { GlassFilter } from '@/components/ui/liquid-glass-button'

export default function Index() {
  return (
    <div className="min-h-screen text-foreground">
      <GlassFilter />
      <GrainOverlay />
      <Navigation />
      <main>
        <Hero />
        <About />
        <div className="panel-light">
          <Skills />
          <Education />
        </div>
        <Work />
        <div className="panel-light">
          <Writing />
          <Speaking />
        </div>
        <Contact />
      </main>
      <WhatsAppFloat />
    </div>
  )
}
