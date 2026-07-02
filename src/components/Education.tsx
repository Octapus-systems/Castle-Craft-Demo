import { motion } from 'framer-motion'

const origins = [
  { country: 'Spain', body: 'Centuries-old specimen Olive trees, Yucca varieties, Chamaerops humilis, Chorisia speciosa, Agave, Washingtonia palms, and elite Dracaena.' },
  { country: 'Thailand', body: 'Mature tropical palms, ancient Ficus specimens, cloud-pruned Bougainvillea, and rare interior tropicals.' },
  { country: 'China', body: 'Secure transport of collector-grade tropical varieties for luxury indoor plantscaping and vertical gardens.' },
  { country: 'India', body: 'Strategic framework for premium sub-tropical specimen development and specialised flora propagation.' }
]

export function Education() {
  return (
    <section id="sourcing" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Featured</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-[10vw] lg:text-[7vw] leading-none tracking-tight mb-8 text-foreground"
        >
          DIRECT FROM SOURCE:<br />THE GLOBAL SPECIMEN NETWORK.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl text-base lg:text-lg text-foreground/80 leading-relaxed mb-16 lg:mb-24"
        >
          What separates Castle Craft is our exclusive global sourcing asset — we select at the
          cradle. Through strategic partnerships with elite international nurseries, we bypass
          intermediaries to supply collector-grade architectural trees directly to your site. From
          gnarled Mediterranean olives to rare tropical palms, we guarantee unmatched health,
          premium scale, and immediate structural prestige.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/10 border border-foreground/10">
          {origins.map((o, i) => (
            <motion.div
              key={o.country}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-background p-8 lg:p-12"
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-xs text-white/80 tracking-widest">0{i + 1}</span>
                <h3 className="font-display text-3xl lg:text-4xl text-white font-bold tracking-tight">
                  {o.country}
                </h3>
              </div>
              <p className="text-sm lg:text-base text-white font-normal leading-relaxed">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
