'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FAQ } from '@/data/faq'

interface FAQAccordionProps {
  faqs: FAQ[]
  className?: string
  variant?: 'light' | 'dark'
}

export function FAQAccordion({ faqs, className, variant = 'light' }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const isDark = variant === 'dark'

  return (
    <div className={cn('space-y-3', className)}>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className={cn(
            'rounded-xl border transition-all duration-200',
            isDark
              ? 'border-white/10 bg-white/5'
              : 'border-border bg-white shadow-card',
            openIndex === index && !isDark && 'border-primary/20 shadow-primary/10'
          )}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex items-center justify-between w-full px-5 py-4 text-left"
            aria-expanded={openIndex === index}
          >
            <span
              className={cn(
                'font-semibold text-sm leading-snug pr-4',
                isDark ? 'text-white' : 'text-gray-900'
              )}
            >
              {faq.question}
            </span>
            <span
              className={cn(
                'flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors',
                openIndex === index
                  ? 'bg-primary text-white'
                  : isDark
                  ? 'bg-white/10 text-white/70'
                  : 'bg-light text-muted'
              )}
            >
              {openIndex === index ? (
                <Minus className="w-3.5 h-3.5" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="overflow-hidden"
              >
                <div
                  className={cn(
                    'px-5 pb-4 text-sm leading-relaxed',
                    isDark ? 'text-white/70' : 'text-muted'
                  )}
                >
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
