import Link from 'next/link'
import {
  Monitor,
  Home,
  Satellite,
  Wifi,
  Globe,
  Camera,
  Building2,
  Server,
  Headphones,
  LayoutDashboard,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Service } from '@/data/services'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Home,
  Satellite,
  Wifi,
  Globe,
  Camera,
  Building2,
  Server,
  Headphones,
  LayoutDashboard,
}

interface ServiceCardProps {
  service: Service
  className?: string
  variant?: 'default' | 'compact'
}

export function ServiceCard({ service, className, variant = 'default' }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Monitor

  if (variant === 'compact') {
    return (
      <Link
        href={service.href}
        className={cn(
          'group flex items-start gap-4 p-5 rounded-2xl border border-border bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300',
          className
        )}
      >
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-200">
          <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors mb-1">
            {service.shortTitle}
          </h3>
          <p className="text-xs text-muted leading-relaxed line-clamp-2">{service.description}</p>
        </div>
        <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-0.5" />
      </Link>
    )
  }

  return (
    <div
      className={cn(
        'group flex flex-col p-6 rounded-2xl border border-border bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300',
        className
      )}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
        <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
        {service.shortTitle}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted leading-relaxed mb-5 flex-1 line-clamp-3">{service.description}</p>

      {/* CTA */}
      <Link
        href={service.href}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-200 mt-auto"
      >
        Learn more
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
