'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Phone, Shield, CheckCircle2, MapPin, Satellite } from 'lucide-react'

const trustItems = [
  { icon: Shield, label: '50+ Years Experience' },
  { icon: CheckCircle2, label: 'Qualified Engineers' },
  { icon: MapPin, label: 'Isle of Man Based' },
  { icon: Satellite, label: 'Starlink Specialists' },
]

function orbitPath(rx: number, ry: number, startDeg: number) {
  const pts = 25
  const xs: number[] = []
  const ys: number[] = []
  const scales: number[] = []
  const opacities: number[] = []
  for (let i = 0; i <= pts; i++) {
    const a = (startDeg * Math.PI / 180) + (i / pts) * 2 * Math.PI
    const x = rx * Math.cos(a)
    const y = ry * Math.sin(a)
    xs.push(x)
    ys.push(y)
    const t = (y + ry) / (2 * ry) // 0 = back, 1 = front
    scales.push(0.35 + t * 2.45)  // 0.35 (far) → 2.8 (near)
    opacities.push(0.2 + t * 0.5) // 0.2 (far) → 0.7 (near)
  }
  return { xs, ys, scales, opacities }
}

const orbitingSatellites = [
  { ...orbitPath(900, 140,   0), size: 36, opacity: 0.65, duration: 28, iconRotate:  35 },
  { ...orbitPath(750,  110, 120), size: 28, opacity: 0.55, duration: 20, iconRotate: -20 },
  { ...orbitPath(1050, 160, 240), size: 40, opacity: 0.60, duration: 38, iconRotate:  60 },
  { ...orbitPath(650,   95,  60), size: 26, opacity: 0.52, duration: 16, iconRotate: -45 },
  { ...orbitPath(850,  130, 180), size: 32, opacity: 0.58, duration: 26, iconRotate:  80 },
  { ...orbitPath(950,  150, 300), size: 30, opacity: 0.55, duration: 34, iconRotate: -15 },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-100" />
      {/* Blue glow top-right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4" />
      {/* Blue glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />

      {/* Orbiting satellites */}
      {orbitingSatellites.map((sat, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-primary"
          style={{ top: '50%', left: '50%' }}
          animate={{ x: sat.xs, y: sat.ys, scale: sat.scales, opacity: sat.opacities }}
          transition={{
            duration: sat.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Satellite
            style={{
              width: sat.size,
              height: sat.size,
              transform: `rotate(${sat.iconRotate}deg)`,
            }}
          />
        </motion.div>
      ))}

      {/* Animated orbs */}
      <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-primary/60 animate-pulse-slow" />
      <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 rounded-full bg-primary/40 animate-float" />
      <div className="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-white/30 animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto text-center"
        >
          {/* Pill badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-slow" />
              Isle of Man&apos;s Premier Technology Specialists
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-[1.7rem] sm:text-3xl md:text-4xl lg:text-[3.4rem] font-black text-white tracking-tight mb-6"
            style={{ lineHeight: 1.35, textShadow: '0 2px 20px rgba(0,0,0,0.8), 0 4px 40px rgba(0,0,0,0.5)' }}
          >
            Trusted AV, Satellite &<br />
            <span className="text-primary">Smart Technology Specialists</span><br />
            Across the Isle of Man
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/65 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Professional TV, Starlink, Wi-Fi, satellite, smart home, home cinema, CCTV, and
            commercial AV installations backed by over 50 years of experience.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="hidden sm:flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:shadow-primary-lg hover:-translate-y-0.5"
            >
              Book a Visit
            </Link>
            <a
              href="tel:+441624623979"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              (01624) 623979
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto"
          >
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-3 py-4 hover:bg-white/10 hover:border-primary/30 transition-all duration-200"
              >
                <item.icon className="w-5 h-5 text-primary" />
                <span className="text-white/80 text-xs font-semibold text-center leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

    </section>
  )
}
