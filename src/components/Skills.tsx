import { motion } from 'framer-motion'

const services = [
  {
    num: '01',
    title: 'Turnkey Landscape Design & Infrastructure',
    body: 'Engineering design and master planning for public infrastructure, commercial resorts, and high-end residential estates. Beachfront layouts and roadway planter infrastructure executed with equal precision.'
  },
  {
    num: '02',
    title: 'Luxury Villa & Resort Landscapes',
    body: 'Turnkey outdoor contracting for ultra-luxury villas and premium hospitality — from beachfront environments to sustainable, majestic desert xeriscaping.'
  },
  {
    num: '03',
    title: 'Collector-Grade Treescaping & Plantscaping',
    body: 'We manage import, unrivalled procurement, logistics, and installation of mature,High-grade architectural specimens, unique flora, and dense vertical garden '
  },
  {
    num: '04',
    title: 'Turnkey Swimming Pools & Water Features',
    body: 'Engineering and aesthetic realization of bespoke infinity pools, architectural water features, and advanced aquatic engineering integrated with your villa\'s MEP systems.'
  },
  {
    num: '05',
    title: 'Smart Irrigation & Sustainable Systems',
    body: 'Custom-engineered water management for salt-tolerant and drought-resistant landscapes — year-round vibrance at reduced consumption.'
  },
  {
    num: '06',
    title: 'Architectural Hardscape & Materials Import',
    body: 'Imported luxury pavings, custom tiles, elite natural stone claddings, architectural planter boxes, and custom-crafted luxury pots.'
  },
  {
    num: '07',
    title: 'Landscape Lighting Design & Installation',
    body: 'Strategic architectural uplighting by our in-house electrical division — designed to illuminate specimen silhouettes and maximize nighttime curb appeal.'
  },
  {
    num: '08',
    title: 'In-House Civil & Interior Fit-Out',
    body: 'Complete coordination across interior design, decoration, electrical, electromechanical, plumbing, glass & aluminum, concrete, plaster and painting works.'
  },
  {
    num: '09',
    title: 'MEP Services',
    body: 'Seamless electromechanical, electrical, and plumbing integration for luxury villas, buildings and infrastructure developments.'
  },
  {
    num: '10',
    title: 'Indoor Plant Studio',
    body: 'Custom indoor greenery solutions bridging the gap between nature and high-end interior design.'
  },
  {
    num: '11',
    title: 'Outdoor Facilities',
    body: 'Custom-designed sports courts, interactive kids’ play zones, architectural pergolas, and premium BBQ kitchens.'
  },
  {
    num: '12',
    title: 'Premium Landscape Maintenance',
    body: 'Long-term ecosystem care that safeguards specimen tree health and preserves investment value indefinitely.'
  }
]

export function Skills() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Services</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[10vw] lg:text-[7vw] leading-none tracking-tight mb-16 lg:mb-24 text-foreground"
        >
          WHAT WE<br />DELIVER
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 border border-foreground/10">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="bg-background p-8 lg:p-10 hover:bg-foreground/5 transition-colors group"
            >
              <div className="text-xs text-white/80 tracking-widest mb-6">{s.num}</div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 leading-tight">
                {s.title}
              </h3>
              <p className="text-sm text-white font-normal leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
