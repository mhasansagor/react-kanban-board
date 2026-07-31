// ============================================================
// StatCard — single metric card with icon, value, label
// ============================================================

import { cn } from '../../utils/helpers'
import { TrendingUp } from 'lucide-react'

const COLOR_VARIANTS = {
  brand: {
    icon: 'bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300',
    accent: 'text-brand-600 dark:text-brand-400',
  },
  amber: {
    icon: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
    accent: 'text-amber-600 dark:text-amber-400',
  },
  emerald: {
    icon: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
    accent: 'text-emerald-600 dark:text-emerald-400',
  },
  slate: {
    icon: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    accent: 'text-slate-600 dark:text-slate-400',
  },
  red: {
    icon: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300',
    accent: 'text-red-600 dark:text-red-400',
  },
  blue: {
    icon: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
    accent: 'text-blue-600 dark:text-blue-400',
  },
  purple: {
    icon: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300',
    accent: 'text-purple-600 dark:text-purple-400',
  },
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  sublabel,
  color = 'brand',
  trend,
  className = '',
}) {
  const variant = COLOR_VARIANTS[color] || COLOR_VARIANTS.brand

  return (
    <div
      className={cn(
        'card-base p-5 hover:shadow-soft transition-shadow duration-200',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {label}
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1.5 leading-none">
            {value}
          </p>
          {sublabel && (
            <p className={cn('text-xs mt-1.5 font-medium', variant.accent)}>{sublabel}</p>
          )}
        </div>
        {Icon && (
          <div
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
              variant.icon
            )}
          >
            <Icon size={20} />
          </div>
        )}
      </div>
      {trend !== undefined && trend !== null && (
        <div className="flex items-center gap-1 mt-3 text-xs">
          <TrendingUp
            size={12}
            className={trend >= 0 ? 'text-emerald-500' : 'text-red-500 rotate-180'}
          />
          <span className={trend >= 0 ? 'text-emerald-600' : 'text-red-600'}>
            {trend >= 0 ? '+' : ''}
            {trend}
          </span>
          <span className="text-slate-400">vs yesterday</span>
        </div>
      )}
    </div>
  )
}
