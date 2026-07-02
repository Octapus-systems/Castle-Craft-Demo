import { motion } from 'framer-motion'
import { LiquidButton } from '@/components/ui/liquid-glass-button'

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxury villa landscape with palms and infinity pool"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center no-anim"
          style={{ filter: 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>


      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-end md:items-center pt-32 pb-20 md:py-0 px-4 sm:px-6 md:px-12 lg:px-16">

        <div className="w-full max-w-6xl mx-auto md:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <img
              src="/castlecraft-logo.svg"
              alt="Castle Craft Contracting LLC"
              className="no-anim h-32 sm:h-40 md:h-52 lg:h-60 w-auto mb-8"
              style={{ filter: 'none' }}
            />


            <h1 className="font-display leading-[0.9] tracking-tight text-[12vw] sm:text-[9vw] md:text-[7vw] lg:text-[6.5vw] text-foreground max-w-5xl">
              Transforming Living Space Into Architectural Masterpieces.
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 text-base sm:text-lg text-foreground/85 max-w-2xl leading-relaxed"
            >
              Premium landscape design & build, collector-grade specimen imports, and luxury civil & MEP
              engineering for elite UAE estates, resorts, and infrastructure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <LiquidButton href="#contact" size="lg">
                Secure a Consultation
                <span aria-hidden>→</span>
              </LiquidButton>
              <LiquidButton href="#contact" size="lg">
                Request an Estimate
              </LiquidButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
