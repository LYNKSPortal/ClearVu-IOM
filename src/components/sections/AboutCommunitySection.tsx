'use client'

import { motion } from 'framer-motion'
import { Heart, Trophy, Star, HeartHandshake } from 'lucide-react'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const WANDER_PATHS = [
  { x: [0,  55,  20, -45, -65, -15,  38,  0], y: [0, -20, -58, -42,  15,  52,  22,  0] },
  { x: [0, -42, -70, -28,  32,  62,  20,  0], y: [0,  30, -10, -55, -48,  10,  45,  0] },
  { x: [0,  25,  68,  45, -20, -58, -30,  0], y: [0, -50, -20,  38,  62,  25, -10,  0] },
  { x: [0, -52, -20,  28,  65,  35, -25,  0], y: [0,  20,  60,  50, -10, -52, -30,  0] },
  { x: [0,  45,  10, -35, -58, -20,  30,  0], y: [0, -35, -62, -30,  25,  55,  20,  0] },
]

const wanderingIcons = [
  { top:  '5%', left:  '5%', size: 28, opacity: 0.38, duration: 14, path: 0, delay: 0  },
  { top:  '8%', left: '30%', size: 20, opacity: 0.26, duration: 20, path: 1, delay: 2  },
  { top:  '6%', left: '62%', size: 52, opacity: 0.36, duration: 10, path: 2, delay: 5  },
  { top:  '5%', left: '84%', size: 22, opacity: 0.30, duration: 17, path: 3, delay: 1  },
  { top: '28%', left:  '2%', size: 58, opacity: 0.44, duration: 13, path: 4, delay: 3  },
  { top: '32%', left: '74%', size: 26, opacity: 0.32, duration: 22, path: 0, delay: 7  },
  { top: '55%', left: '16%', size: 22, opacity: 0.26, duration: 18, path: 1, delay: 4  },
  { top: '50%', left: '90%', size: 48, opacity: 0.40, duration: 11, path: 2, delay: 6  },
  { top: '70%', left: '44%', size: 18, opacity: 0.24, duration: 24, path: 3, delay: 2  },
  { top: '75%', left: '68%', size: 36, opacity: 0.42, duration:  9, path: 4, delay: 8  },
  { top: '85%', left:  '8%', size: 54, opacity: 0.38, duration: 16, path: 0, delay: 1  },
  { top: '90%', left: '52%', size: 22, opacity: 0.28, duration: 21, path: 1, delay: 5  },
]

const highlights = [
  { icon: Trophy, title: 'CleerVu Classic Golf Tournament', desc: 'Our annual charity golf event raising funds for Isle of Man causes.' },
  { icon: Heart,  title: 'Mannin Cancers Support',          desc: 'Raised over £8,000 for cancer charities through our events and campaigns.' },
  { icon: Star,   title: 'Prostate Cancer Awareness',       desc: 'Active supporter of awareness campaigns across the Isle of Man.' },
]

export function AboutCommunitySection() {
  return (
    <section className="section-padding bg-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px]" />

      {/* Wandering charity icons */}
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
          <HeartHandshake style={{ width: icon.size, height: icon.size }} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="right">
            <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-4">
              <Heart className="w-4 h-4" />
              Community
            </span>
            <h2 className="section-title-white mb-5">Giving Back to the Isle of Man</h2>
            <p className="text-white/65 leading-relaxed mb-4">
              CleerVu is proud to support local charities, sporting events, and community
              initiatives across the Isle of Man. From fundraising events such as The CleerVu
              Classic charity golf competition to awareness campaigns supporting cancer charities
              and local causes, giving back to the community remains an important part of who
              we are.
            </p>
          </AnimatedSection>
          <StaggerContainer className="space-y-4">
            {highlights.map((item, i) => (
              <StaggerItem key={i}>
                <div className="flex gap-4 glass-card p-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1">{item.title}</h3>
                    <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
