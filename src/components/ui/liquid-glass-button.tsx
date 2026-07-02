import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * LiquidButton — frosted "liquid glass" button.
 * Uses an SVG turbulence + displacement filter for the liquid refraction,
 * plus a backdrop-blur surface, an inner highlight ring, and a shine sweep.
 */

const liquidButtonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-wide transition-[transform,box-shadow,filter] duration-300 outline-none cursor-pointer select-none overflow-hidden [&_svg]:pointer-events-none [&_svg]:size-4 disabled:pointer-events-none disabled:opacity-50 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white/40",
  {
    variants: {
      variant: {
        default: "text-foreground",
        light: "text-[hsl(179_60%_10%)]",
      },
      size: {
        sm: "h-9 px-5 text-xs",
        md: "h-11 px-7 text-sm",
        lg: "h-12 px-8 text-sm",
        xl: "h-14 px-10 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "lg" },
  }
)

const filterId = "liquid-glass-filter"

function GlassFilter() {
  return (
    <svg aria-hidden className="absolute -z-10 h-0 w-0" width="0" height="0">
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.008"
            numOctaves="2"
            seed="92"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="70"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="0.6" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidButtonVariants> {
  href?: string
  target?: string
  rel?: string
}

export const LiquidButton = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant, size, children, href, target, rel, type = "button", ...buttonProps }, ref) => {
    const content = (
      <>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            backdropFilter: `url(#${filterId}) blur(3px) saturate(140%)`,
            WebkitBackdropFilter: `url(#${filterId}) blur(3px) saturate(140%)`,
            background:
              "linear-gradient(140deg, hsl(0 0% 100% / 0.22) 0%, hsl(0 0% 100% / 0.06) 45%, hsl(0 0% 100% / 0.02) 100%)",
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            boxShadow:
              "inset 0 1px 0 hsl(0 0% 100% / 0.55), inset 0 -1px 0 hsl(0 0% 100% / 0.15), 0 1px 2px hsl(0 0% 0% / 0.25), 0 12px 30px -10px hsl(179 98% 4% / 0.55)",
            border: "1px solid hsl(0 0% 100% / 0.25)",
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 hover:opacity-100"
          style={{
            background:
              "linear-gradient(115deg, transparent 30%, hsl(0 0% 100% / 0.35) 50%, transparent 70%)",
            mixBlendMode: "screen",
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </>
    )

    const classes = cn(liquidButtonVariants({ variant, size }), className)

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          className={classes}
          aria-label={buttonProps["aria-label"]}
        >
          {content}
        </a>
      )
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} {...buttonProps}>
        {content}
      </button>
    )
  }
)
LiquidButton.displayName = "LiquidButton"

export { GlassFilter, liquidButtonVariants }
