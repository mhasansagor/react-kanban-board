// ============================================================
// Textarea — multi-line text input
// ============================================================

import { forwardRef } from 'react'
import { cn } from '../../utils/helpers'

const Textarea = forwardRef(function Textarea(
  { label, error, className = '', id, containerClassName = '', rows = 4, ...props },
  ref
) {
  const inputId = id || props.name
  return (
    <div className={cn('w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        className={cn(
          'input-base resize-y min-h-[80px]',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
})

export default Textarea
