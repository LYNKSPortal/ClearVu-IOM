'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote, MessageSquare } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils'

const WANDER_PATHS = [
  { x: [0,  55,  20, -45, -65, -15,  38,  0], y: [0, -20, -58, -42,  15,  52,  22,  0] },
  { x: [0, -42, -70, -28,  32,  62,  20,  0], y: [0,  30, -10, -55, -48,  10,  45,  0] },
  { x: [0,  25,  68,  45, -20, -58, -30,  0], y: [0, -50, -20,  38,  62,  25, -10,  0] },
  { x: [0, -52, -20,  28,  65,  35, -25,  0], y: [0,  20,  60,  50, -10, -52, -30,  0] },
  { x: [0,  45,  10, -35, -58, -20,  30,  0], y: [0, -35, -62, -30,  25,  55,  20,  0] },
]

const wanderingIcons = [
  { top:  '4%', left:  '6%', size: 16, opacity: 0.38, duration: 14, path: 0, delay: 0   },
  { top:  '8%', left: '28%', size: 12, opacity: 0.28, duration: 20, path: 1, delay: 2   },
  { top:  '6%', left: '58%', size: 34, opacity: 0.36, duration: 10, path: 2, delay: 5   },
  { top:  '5%', left: '82%', size: 14, opacity: 0.30, duration: 17, path: 3, delay: 1   },
  { top: '22%', left:  '3%', size: 38, opacity: 0.44, duration: 13, path: 4, delay: 3   },
  { top: '28%', left: '72%', size: 16, opacity: 0.34, duration: 22, path: 0, delay: 7   },
  { top: '38%', left: '18%', size: 14, opacity: 0.26, duration: 18, path: 1, delay: 4   },
  { top: '42%', left: '88%', size: 32, opacity: 0.40, duration: 11, path: 2, delay: 6   },
  { top: '55%', left: '42%', size: 12, opacity: 0.24, duration: 24, path: 3, delay: 2   },
  { top: '62%', left: '66%', size: 22, opacity: 0.42, duration:  9, path: 4, delay: 8   },
  { top: '72%', left:  '8%', size: 36, opacity: 0.38, duration: 16, path: 0, delay: 1   },
  { top: '78%', left: '50%', size: 14, opacity: 0.28, duration: 21, path: 1, delay: 5   },
  { top: '85%', left: '78%', size: 18, opacity: 0.35, duration: 12, path: 2, delay: 3   },
  { top: '18%', left: '44%', size: 12, opacity: 0.22, duration: 26, path: 3, delay: 9   },
  { top: '48%', left: '24%', size: 16, opacity: 0.30, duration: 15, path: 4, delay: 4   },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn('w-4 h-4', i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300')}
        />
      ))}
    </div>
  )
}

export function TestimonialsSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((c) => (c + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  }

  return (
    <section className="section-padding bg-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />

      {/* Wandering chat icons */}
      {wanderingIcons.map((icon, i) => (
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
          <MessageSquare style={{ width: icon.size, height: icon.size }} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <span className="section-label text-primary/80">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Testimonials
          </span>
          <h2 className="section-title-white mb-4">What Our Customers Say</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Trusted by hundreds of homeowners and businesses across the Isle of Man.
          </p>
        </AnimatedSection>

        {/* Slider */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 md:p-12 min-h-[280px] flex flex-col justify-between">
            <Quote className="w-10 h-10 text-primary/40 mb-4 flex-shrink-0" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="flex-1"
              >
                <h3 className="text-lg font-bold text-white mb-3">
                  {testimonials[current].title}
                </h3>
                <p className="text-white/70 leading-relaxed text-base mb-6">
                  &ldquo;{testimonials[current].content}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <StarRating rating={testimonials[current].rating} />
                    {testimonials[current].service && (
                      <p className="text-white/40 text-xs mt-2">{testimonials[current].service}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <span className="text-primary text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-medium">Verified Review</p>
                      <p className="text-white/40 text-xs">Isle of Man</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all hover:border-primary/50"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1)
                    setCurrent(i)
                  }}
                  className={cn(
                    'rounded-full transition-all duration-300',
                    i === current
                      ? 'w-8 h-2 bg-primary'
                      : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all hover:border-primary/50"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Facebook trust badge */}
          <AnimatedSection delay={0.3} className="flex items-center justify-center gap-3 mt-8">
            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <div className="w-5 h-5 rounded bg-[#1877f2] flex items-center justify-center">
                <span className="text-white text-xs font-bold">f</span>
              </div>
              <span className="text-white/70 text-xs font-medium">2,000+ Facebook Followers</span>
              <span className="text-primary text-xs">★ Isle of Man Local Business</span>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
