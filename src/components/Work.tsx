import { motion } from 'framer-motion'

const projects = [
  {
    category: 'Luxury Villa & Beachfront',
    title: 'Ultra-Luxury Beachfront Villa Landscapes',
    body: 'Architectural alignment of private villa boundaries with coastal frontage — clusters of multi-headed Washingtonia palms, minimalist xeriscaping, custom infinity pool integration, and imported stone claddings.',
    image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    category: 'Infrastructure',
    title: 'Grand Scale Landscape Infrastructure',
    body: 'Multi-kilometer roadway landscaping featuring structural planter beds, high-performance automated irrigation networks, and synchronized specimen palm clustering designed for maximum public curb appeal.',
    image: 'https://images.pexels.com/photos/2437291/pexels-photo-2437291.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    category: 'Hospitality',
    title: 'High-End Resort & Hospitality Destinations',
    body: 'Turnkey resort environments — sculpted botanical journeys, layered lighting scenes and architectural water features that anchor the guest experience.',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    category: 'Interior Plantscaping',
    title: 'Plants Design Studio & Vertical Gardens',
    body: 'Dense interior plantscaping and vertical garden installations using rare, collector-grade tropicals imported from our Thailand and China networks.',
    image: 'https://images.pexels.com/photos/1470171/pexels-photo-1470171.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    category: 'Aquatic',
    title: 'Bespoke Swimming Pools & Water Features',
    body: 'Infinity drops, architectural water elements and aquatic MEP integration engineered end-to-end by our in-house crews.',
    image: 'https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    category: 'Maintenance',
    title: 'Turnkey Fit-Outs & Ecosystem Care',
    body: 'Long-term maintenance programs and complete in-house fit-out coordination that protects specimen tree health and preserves asset value.',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1600'
  }
]

export function Work() {
  return (
    <section id="portfolio" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Portfolio</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[10vw] lg:text-[7vw] leading-none tracking-tight mb-16 lg:mb-24 text-foreground"
        >
          SELECTED<br />PROJECTS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1 }}
              className={i % 3 === 0 ? 'md:col-span-2' : ''}
            >
              <div className="photo-3d mb-4 aspect-[4/3] md:aspect-[16/10]">
                <img src={p.image} alt={p.title} />
              </div>
              <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">{p.category}</p>
              <h3 className="text-xl lg:text-2xl font-light text-foreground mb-3">{p.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed max-w-2xl">{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
