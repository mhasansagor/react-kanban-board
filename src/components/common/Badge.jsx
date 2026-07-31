// ============================================================
// Badge — small pill for status / priority / tags
// ============================================================

import { cn } from '../../utils/helpers'

export default function Badge({ children, className = '', dot = false, dotClass = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium',
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotClass)} />}
      {children}
    </span>
  )
}
