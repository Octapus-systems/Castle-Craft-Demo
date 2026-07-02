import { useState } from 'react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollVisibility } from '@/hooks/useScrollVisibility'
import { cn } from '@/lib/utils'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'sourcing', label: 'Sourcing' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'values', label: 'Vision' },
  { id: 'materials', label: 'Materials' },
  { id: 'contact', label: 'Contact' },
]

const socialLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/971503487003' },
  { label: 'Email', href: 'mailto:info@castlecraft.ae' },
  { label: 'Call', href: 'tel:+971503487003' },
]

export function Navigation() {
  const activeSection = useActiveSection()
  const isVisible = useScrollVisibility()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-4 left-4 right-4 z-50 md:hidden">
        <div className="glass-nav flex justify-between items-center px-5 py-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-sm text-foreground font-medium"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
          <a
            href="https://wa.me/971503487003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground hover:opacity-70 transition-opacity"
          >
            WhatsApp
          </a>
        </div>

        <div
          className={cn(
            'glass-nav mt-3 flex flex-col items-start gap-3 p-4 transition-all duration-300',
            mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          )}
          style={{ borderRadius: '1.5rem' }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                'text-sm text-foreground transition-all duration-300 relative py-1 w-full text-left',
                'hover:opacity-60',
                activeSection === item.id && 'font-semibold'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Social Links */}
      <div className="hidden md:block fixed top-6 right-6 z-50">
        <div className="glass-nav flex items-center gap-6 px-6 py-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-sm text-foreground hover:opacity-70 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>


      {/* Desktop Nav */}
      <nav
        className={cn(
          'hidden md:block fixed bottom-6 right-6 z-50 transition-all duration-500',
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
        )}
      >
        <div className="glass-nav flex flex-col items-end gap-2 px-5 py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                'text-sm text-foreground transition-all duration-300 relative py-1',
                'hover:opacity-70',
                activeSection === item.id && 'font-semibold'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

    </>
  )
}
