import { motion } from 'framer-motion'

const values = [
  { title: 'Engineering Rigor', body: 'Civil, MEP and aquatic works engineered natively by our in-house crews for uncompromised integration.' },
  { title: 'Botanical Exclusivity', body: 'Collector-grade specimens hand-selected at source through our Spain, Thailand, China and India nursery partnerships.' },
  { title: 'Turnkey Reliability', body: 'One accountable partner across landscape, interior, electrical, plumbing and fit-out scopes.' },
  { title: 'Architectural Symbiosis', body: 'Every specimen, stone and light placed to amplify — never compete with — the architecture it frames.' }
]

export function Writing() {
  return (
    <section id="values" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Vision · Mission · Values</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs text-foreground/60 tracking-widest uppercase mb-4">Vision</p>
            <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed">
              To be recognised as the premier multidisciplinary landscaping partner across the
              Middle East — setting the benchmark for the integration of high-end civil engineering
              and collector-grade botanical artistry under a complete design-and-build framework.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="text-xs text-foreground/60 tracking-widest uppercase mb-4">Mission</p>
            <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed">
              To maximise the aesthetic power and commercial value of our clients' properties
              through seamless turnkey execution, direct global sourcing, unified in-house trades,
              and world-class asset-preserving landscape maintenance.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10 border border-foreground/10">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-background p-8"
            >
              <h3 className="text-lg font-medium text-foreground mb-3">{v.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
