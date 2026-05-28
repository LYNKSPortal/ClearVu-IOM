'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight, Handshake, Tv, House, Satellite, Wifi, Globe, Camera, Building2, Server, Headphones, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const WANDER_PATHS = [
  { x: [0,  55,  20, -45, -65, -15,  38,  0], y: [0, -20, -58, -42,  15,  52,  22,  0] },
  { x: [0, -42, -70, -28,  32,  62,  20,  0], y: [0,  30, -10, -55, -48,  10,  45,  0] },
  { x: [0,  25,  68,  45, -20, -58, -30,  0], y: [0, -50, -20,  38,  62,  25, -10,  0] },
  { x: [0, -52, -20,  28,  65,  35, -25,  0], y: [0,  20,  60,  50, -10, -52, -30,  0] },
  { x: [0,  45,  10, -35, -58, -20,  30,  0], y: [0, -35, -62, -30,  25,  55,  20,  0] },
]

const RAIN_DURATION = 10

const fallingTVIcons = [
  { left:  '4%', size: 30, opacity: 0.40, duration: RAIN_DURATION * 1.1, delay: -(RAIN_DURATION *  0/12) },
  { left: '11%', size: 46, opacity: 0.55, duration: RAIN_DURATION * 0.9, delay: -(RAIN_DURATION *  1/12) },
  { left: '19%', size: 26, opacity: 0.35, duration: RAIN_DURATION * 1.3, delay: -(RAIN_DURATION *  2/12) },
  { left: '27%', size: 58, opacity: 0.60, duration: RAIN_DURATION * 0.8, delay: -(RAIN_DURATION *  3/12) },
  { left: '36%', size: 34, opacity: 0.42, duration: RAIN_DURATION * 1.2, delay: -(RAIN_DURATION *  4/12) },
  { left: '45%', size: 24, opacity: 0.32, duration: RAIN_DURATION * 1.5, delay: -(RAIN_DURATION *  5/12) },
  { left: '54%', size: 50, opacity: 0.52, duration: RAIN_DURATION * 1.0, delay: -(RAIN_DURATION *  6/12) },
  { left: '63%', size: 30, opacity: 0.38, duration: RAIN_DURATION * 0.9, delay: -(RAIN_DURATION *  7/12) },
  { left: '72%', size: 64, opacity: 0.58, duration: RAIN_DURATION * 1.1, delay: -(RAIN_DURATION *  8/12) },
  { left: '80%', size: 26, opacity: 0.34, duration: RAIN_DURATION * 1.4, delay: -(RAIN_DURATION *  9/12) },
  { left: '88%', size: 40, opacity: 0.46, duration: RAIN_DURATION * 0.85,delay: -(RAIN_DURATION * 10/12) },
  { left: '95%', size: 56, opacity: 0.55, duration: RAIN_DURATION * 1.2, delay: -(RAIN_DURATION * 11/12) },
]

const wanderingIcons = [
  { top:  '5%', left:  '5%', size: 28, opacity: 0.38, duration: 14, path: 0, delay: 0  },
  { top: '10%', left: '25%', size: 22, opacity: 0.26, duration: 20, path: 1, delay: 2  },
  { top:  '8%', left: '55%', size: 56, opacity: 0.36, duration: 10, path: 2, delay: 5  },
  { top:  '6%', left: '80%', size: 24, opacity: 0.30, duration: 17, path: 3, delay: 1  },
  { top: '30%', left:  '2%', size: 62, opacity: 0.44, duration: 13, path: 4, delay: 3  },
  { top: '35%', left: '70%', size: 28, opacity: 0.32, duration: 22, path: 0, delay: 7  },
  { top: '55%', left: '15%', size: 24, opacity: 0.26, duration: 18, path: 1, delay: 4  },
  { top: '50%', left: '88%', size: 52, opacity: 0.40, duration: 11, path: 2, delay: 6  },
  { top: '70%', left: '42%', size: 20, opacity: 0.24, duration: 24, path: 3, delay: 2  },
  { top: '75%', left: '65%', size: 38, opacity: 0.42, duration:  9, path: 4, delay: 8  },
  { top: '85%', left:  '8%', size: 58, opacity: 0.38, duration: 16, path: 0, delay: 1  },
  { top: '90%', left: '50%', size: 24, opacity: 0.28, duration: 21, path: 1, delay: 5  },
]

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeroProps {
  title: string
  subtitle?: string
  breadcrumbs?: BreadcrumbItem[]
  badge?: string
  className?: string
  variant?: 'dark' | 'gradient'
  showWanderingIcons?: boolean
  fallingIcons?: 'tv' | 'home' | 'satellite' | 'wifi' | 'globe' | 'camera' | 'building' | 'server' | 'headphones' | 'phone'
}

export function PageHero({
  title,
  subtitle,
  breadcrumbs,
  badge,
  className,
  variant = 'dark',
  showWanderingIcons = false,
  fallingIcons,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-dark pt-32 pb-16 md:pt-40 md:pb-20',
        className
      )}
    >
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-primary/15 rounded-full blur-[100px] -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/8 rounded-full blur-[80px] translate-y-1/4 -translate-x-1/4" />

      {/* Falling icons */}
      {fallingIcons && (
        <>
          <style>{`
            @keyframes cv-float-up {
              0%   { transform: translateY(1500px); opacity: 0; }
              4%   { transform: translateY(1500px); opacity: 1; }
              100% { transform: translateY(-300px);  opacity: 1; }
            }
          `}</style>
          {fallingTVIcons.map((icon, i) => (
            <div
              key={`falling-${i}`}
              className="absolute pointer-events-none text-primary"
              style={{ left: icon.left, top: 0, opacity: icon.opacity }}
            >
              <div style={{
                animationName: 'cv-float-up',
                animationDuration: `${icon.duration}s`,
                animationDelay: `${-(icon.duration * i / 12).toFixed(2)}s`,
                animationIterationCount: 'infinite',
                animationTimingFunction: 'linear',
                animationFillMode: 'both',
              }}>
                {fallingIcons === 'tv'
                  ? <Tv style={{ width: icon.size, height: icon.size, transform: 'rotate(180deg)' }} />
                  : fallingIcons === 'home'
                  ? <House style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'satellite'
                  ? <Satellite style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'wifi'
                  ? <Wifi style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'globe'
                  ? <Globe style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'camera'
                  ? <Camera style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'building'
                  ? <Building2 style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'server'
                  ? <Server style={{ width: icon.size, height: icon.size }} />
                  : fallingIcons === 'headphones'
                  ? <Headphones style={{ width: icon.size, height: icon.size }} />
                  : <Phone style={{ width: icon.size, height: icon.size }} />
                }
              </div>
            </div>
          ))}
        </>
      )}

      {/* Wandering handshake icons */}
      {showWanderingIcons && wanderingIcons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-primary"
          style={{ top: icon.top, left: icon.left, opacity: icon.opacity }}
          animate={{
            x: WANDER_PATHS[icon.path].x,
            y: WANDER_PATHS[icon.path].y,
          }}
          transition={{
            duration: icon.duration,
            delay: icon.delay,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        >
          <Handshake style={{ width: icon.size, height: icon.size }} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-white/40 mb-6"
          >
            <Link href="/" className="hover:text-white/70 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white/70 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/70">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Badge */}
        {badge && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-xs font-semibold text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {badge}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight max-w-4xl mb-4" style={{ lineHeight: 1.35 }}>
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-base md:text-lg text-white/60 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
