import { motion } from 'framer-motion'

const materials = [
  { title: 'Specimen Flora', body: 'Olea europaea varieties (small to centuries-old), Yucca rostrata,Chamaerops humilis, Chorisia speciosa, Agave, Washingtonia robusta, Dracaena Draco, Ficus, Bougainvillea, Queensland Bottle Tree, luxury outdoor plants, ornamental trees and indoor plants' },
  { title: 'Hardscapes', body: 'Imported luxury pavings, exotic stone claddings, architectural tiles, custom geometric planter boxes, and elite heavy-duty pots.' },
  { title: 'Smart Irrigation', body: 'Custom micro-drip and automated smart irrigation tailored for villas, resorts, beachfront projects and infrastructure.' },
  { title: 'Architectural Lighting', body: 'High-end low-voltage LED uplighting for specimen silhouettes — installed by our in-house electrical division.' },
  { title: 'Soils & Substrates', body: 'Specialised sandy loam and compost mixtures optimised for salt-tolerant and drought-resistant Mediterranean and desert species.' },
  { title: 'Turf Options', body: 'Focus on drought-resistant planting and xeriscaping — premium natural and artificial turf available on request.' }
]

export function Speaking() {
  return (
    <section id="materials" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Materials & Supply</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[10vw] lg:text-[7vw] leading-none tracking-tight mb-16 lg:mb-24 text-foreground"
        >
          RARE, HIGH-GRADE<br />BY DEFAULT.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {materials.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="border border-foreground/15 rounded-sm p-8 hover:border-foreground/40 transition-colors"
            >
              <h3 className="text-lg lg:text-xl font-light text-foreground mb-4">{m.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{m.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
