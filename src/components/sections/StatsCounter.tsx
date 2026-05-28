'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

interface Stat {
  value: number
  suffix: string
  label: string
  prefix?: string
}

const stats: Stat[] = [
  { value: 50, suffix: '+', label: 'Years of Experience', prefix: '' },
  { value: 2, suffix: 'K+', label: 'Facebook Followers', prefix: '' },
  { value: 100, suffix: '+', label: 'Services Offered', prefix: '' },
  { value: 50, suffix: '', label: 'Min Call-Out', prefix: '£' },
]

function AnimatedNumber({ value, suffix, prefix = '' }: { value: number; suffix: string; prefix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const started = useRef(false)

  useEffect(() => {
    if (isInView && !started.current) {
      started.current = true
      const duration = 1800
      const steps = 50
      const increment = value / steps
      let current = 0
      const interval = setInterval(() => {
        current += increment
        if (current >= value) {
          setDisplay(value)
          clearInterval(interval)
        } else {
          setDisplay(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(interval)
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-black text-primary">
      {prefix}{display}{suffix}
    </span>
  )
}

export function StatsCounter() {
  return (
    <section className="py-16 bg-white border-y border-border">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="text-center">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <p className="mt-2 text-sm font-medium text-muted">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
