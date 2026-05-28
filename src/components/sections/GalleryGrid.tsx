'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Tag } from 'lucide-react'
import { galleryItems, galleryCategories } from '@/data/gallery'
import { cn } from '@/lib/utils'

export function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  return (
    <div>
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200',
              activeFilter === cat
                ? 'bg-primary text-white shadow-primary'
                : 'bg-white text-muted border border-border hover:border-primary hover:text-primary'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="group relative overflow-hidden rounded-2xl bg-light border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="relative aspect-[4/3] overflow-hidden bg-dark flex flex-col items-center justify-center gap-3">
                {/* Grid pattern */}
                <div className="absolute inset-0 grid-pattern opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
                {/* Logo */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <Image
                    src="/images/white-version.png"
                    alt="CleerVu"
                    width={120}
                    height={30}
                    className="h-8 w-auto opacity-90"
                  />
                  <span className="text-white/40 text-xs font-medium tracking-widest uppercase">Image Coming Soon</span>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="badge-primary text-xs">
                    <Tag className="w-3 h-3" />
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-4">
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                {item.location && (
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                    {item.location}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted">
          <p>No projects found in this category.</p>
        </div>
      )}
    </div>
  )
}
