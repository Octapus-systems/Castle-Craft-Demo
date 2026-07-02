import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-foreground/60 tracking-widest uppercase">About Castle Craft</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          className="font-display text-[10vw] lg:text-[7vw] leading-none tracking-tight mb-16 lg:mb-24 text-foreground"
        >
          THE CASTLE CRAFT<br />DIFFERENCE
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 mb-24 lg:mb-32">
          <motion.div {...fadeInUp} className="order-2 lg:order-1">
            <div className="photo-3d aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Luxury villa landscape with mature palms"
              />
            </div>
            <p className="mt-4 text-xs text-foreground/60 tracking-widest uppercase">
              Ultra-luxury beachfront estate — Dubai, UAE
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="order-1 lg:order-2 flex items-center"
          >
            <p className="text-base lg:text-lg text-foreground/85 leading-relaxed">
              Castle Craft Contracting LLC is a premier, multidisciplinary firm based in the UAE,
              specializing in turnkey landscape design, infrastructure projects, and complete
              decorative and architectural fit-out solutions. We bridge the gap between high-end
              engineering precision and natural luxury.
            </p>
          </motion.div>
        </div>

        <motion.div {...fadeInUp} className="mb-24 lg:mb-32">
          <h3 className="font-display text-[7vw] lg:text-[4.5vw] leading-[1.02] tracking-tight text-foreground/70">
            "OUR MASTERY LIES IN <span className="text-foreground">SCULPTING ELITE,<br />HIGH-END LANDSCAPES</span> THROUGH SEAMLESS<br />TURNKEY SOLUTIONS."
          </h3>
          <p className="mt-6 text-sm text-foreground/60 tracking-widest uppercase">
            — CEO, Castle Craft Contracting LLC
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
          <motion.div {...fadeInUp} className="flex items-center lg:text-right">
            <p className="text-base lg:text-lg text-foreground/85 leading-relaxed">
              To eliminate subcontractor friction, we provide a complete turnkey solution covering
              interior design and decoration, electrical, electromechanical, plumbing, glass and
              aluminum works, concrete works, plaster works, and painting works — all handled by our
              dedicated in-house team alongside our landscape projects.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <div className="photo-3d aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Architectural water feature and specimen trees"
              />
            </div>
            <p className="mt-4 text-xs text-foreground/60 tracking-widest uppercase">
              In-house MEP & aquatic engineering
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
