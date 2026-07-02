import { motion } from 'framer-motion'
import { useState } from 'react'
import { z } from 'zod'
import { LiquidButton } from '@/components/ui/liquid-glass-button'

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' as const }
}

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  message: z.string().trim().min(1, 'Message is required').max(1000)
})

const WHATSAPP_NUMBER = '971503487003'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string>('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const data = {
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      message: String(form.get('message') || '')
    }
    const result = contactSchema.safeParse(data)
    if (!result.success) {
      setError(result.error.issues[0]?.message || 'Please check your inputs')
      setStatus('error')
      return
    }
    const text = `New enquiry from ${data.name}%0AEmail: ${data.email}%0APhone: ${data.phone}%0A%0A${encodeURIComponent(data.message)}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener')
    setStatus('success')
    setError('')
    ;(e.currentTarget as HTMLFormElement).reset()
  }

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-foreground/60 tracking-widest uppercase">Contact</span>
          <div className="w-6 h-px bg-foreground/40 mt-2" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-[12vw] lg:text-[8vw] leading-none tracking-tight mb-16 text-foreground"
        >
          Let's build something rare.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Contact info */}
          <motion.div {...fadeInUp} className="space-y-8">
            <div>
              <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">Office</p>
              <p className="text-base lg:text-lg text-foreground/90 leading-relaxed">
                Irish Bay — 901, Business Bay<br />Dubai, United Arab Emirates
              </p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">Phone</p>
              <a href="tel:+971503487003" className="text-base lg:text-lg text-foreground hover:underline underline-offset-4">
                +971 50 348 7003
              </a>
            </div>
            <div>
              <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">Email</p>
              <a href="mailto:info@castlecraft.ae" className="text-base lg:text-lg text-foreground hover:underline underline-offset-4">
                info@castlecraft.ae
              </a>
            </div>
            <div>
              <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">Hours</p>
              <p className="text-base lg:text-lg text-foreground/90">Mon — Sat · 8:00 AM – 5:00 PM</p>
            </div>

            <div className="pt-4">
              <iframe
                title="Castle Craft office location"
                src="https://www.google.com/maps?q=Irish+Bay+Business+Bay+Dubai&output=embed"
                className="w-full h-64 rounded-sm border border-foreground/15 grayscale"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            {...fadeInUp}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <p className="text-xs text-foreground/60 tracking-widest uppercase mb-2">Free Quote / Estimate Request</p>
            <input
              name="name"
              placeholder="Full name"
              maxLength={100}
              required
              className="w-full bg-transparent border-b border-foreground/25 focus:border-foreground py-3 text-base text-foreground placeholder:text-foreground/50 outline-none transition-colors"
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              maxLength={255}
              required
              className="w-full bg-transparent border-b border-foreground/25 focus:border-foreground py-3 text-base text-foreground placeholder:text-foreground/50 outline-none transition-colors"
            />
            <input
              name="phone"
              placeholder="Phone (optional)"
              maxLength={30}
              className="w-full bg-transparent border-b border-foreground/25 focus:border-foreground py-3 text-base text-foreground placeholder:text-foreground/50 outline-none transition-colors"
            />
            <textarea
              name="message"
              placeholder="Tell us about your project — location, scope, timeline..."
              rows={5}
              maxLength={1000}
              required
              className="w-full bg-transparent border-b border-foreground/25 focus:border-foreground py-3 text-base text-foreground placeholder:text-foreground/50 outline-none transition-colors resize-none"
            />
            {status === 'error' && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            {status === 'success' && (
              <p className="text-sm text-foreground/80">Opening WhatsApp — we'll reply shortly.</p>
            )}
            <LiquidButton type="submit" size="lg" variant="light" className="mt-4">
              Send Enquiry via WhatsApp
              <span aria-hidden>→</span>
            </LiquidButton>
          </motion.form>
        </div>

        <motion.footer
          {...fadeInUp}
          className="pt-8 border-t border-foreground/15 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Castle Craft Contracting LLC. All rights reserved.
          </p>
          <p className="text-xs text-foreground/60">
            Dubai · United Arab Emirates
          </p>
        </motion.footer>
      </div>
    </section>
  )
}
