'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check, Globe, Zap, Signal, Wifi } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const SHOOT_DURATION = 10

const shootingIcons = [
  { top: '8%',  size: 18, opacity: 0.40, delay: 0                    },
  { top: '22%', size: 22, opacity: 0.35, delay: SHOOT_DURATION / 6   },
  { top: '38%', size: 16, opacity: 0.45, delay: SHOOT_DURATION / 6 * 2 },
  { top: '54%', size: 24, opacity: 0.38, delay: SHOOT_DURATION / 6 * 3 },
  { top: '70%', size: 20, opacity: 0.42, delay: SHOOT_DURATION / 6 * 4 },
  { top: '85%', size: 18, opacity: 0.36, delay: SHOOT_DURATION / 6 * 5 },
]

const benefits = [
  'Professional Starlink installation',
  'Suitable for remote and rural properties',
  'Home and business installations',
  'Kit supplied or customer supplied',
  'Account setup support',
  'Clean cable routing & secure mounting',
  'Wi-Fi optimisation included',
  'Ongoing technical support',
]

const stats = [
  { icon: Zap, value: '50–200+', label: 'Mbps Download Speeds' },
  { icon: Signal, value: '20–40ms', label: 'Low Latency' },
  { icon: Wifi, value: '100%', label: 'Isle of Man Coverage' },
  { icon: Globe, value: '24/7', label: 'Always-On Connectivity' },
]

export function StarlinkFeature() {
  return (
    <section className="section-padding bg-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />

      {/* Shooting Wi-Fi icons */}
      {shootingIcons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-primary"
          style={{ top: icon.top }}
          animate={{
            x:       [-200, -200, 2500, 2500],
            scale:   [0.2,  0.2,  3.0,  3.0],
            opacity: [0, icon.opacity, icon.opacity, 0],
          }}
          transition={{
            duration: SHOOT_DURATION,
            delay: icon.delay,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'linear',
            times: [0, 0.03, 0.97, 1],
          }}
        >
          <Wifi style={{ width: icon.size, height: icon.size }} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <AnimatedSection direction="right">
            <span className="section-label text-primary">
              <Globe className="w-4 h-4" />
              Starlink Installation
            </span>
            <h2 className="section-title-white mb-5">
              Fast Internet for Every Corner of the Isle of Man
            </h2>
            <p className="text-white/65 leading-relaxed mb-6">
              CleerVu supplies and installs Starlink systems across the Isle of Man for homes,
              businesses, and remote properties. Our qualified engineers handle the installation,
              setup, mounting, cabling, and optimisation so you can enjoy fast and reliable
              internet with minimal hassle.
            </p>

            {/* Benefits list */}
            <ul className="space-y-2.5 mb-8">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  {benefit}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/starlink"
                className="btn-primary"
              >
                Learn About Starlink
              </Link>
              <Link
                href="/contact"
                className="btn-ghost-white"
              >
                Book Installation
              </Link>
            </div>
          </AnimatedSection>

          {/* Right - stats grid */}
          <AnimatedSection direction="left" delay={0.15}>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-card p-5 group hover:border-primary/30 transition-colors"
                >
                  <stat.icon className="w-6 h-6 text-primary mb-3" />
                  <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Callout card */}
            <div className="glass-card p-6 border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Perfect for Remote Properties</h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Starlink is ideal for farms, rural homes, and any property where traditional
                    broadband is slow, unreliable, or unavailable.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
