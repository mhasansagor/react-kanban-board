// ============================================================
// Card — generic surface container
// ============================================================

import { cn } from '../../utils/helpers'

export default function Card({ children, className = '', hover = false, onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'card-base p-5',
        hover && 'transition-all duration-200 hover:shadow-soft hover:-translate-y-0.5 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
