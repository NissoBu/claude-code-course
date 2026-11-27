import { Children } from "react"

import { Reveal } from "./reveal"

type StaggerProps = {
  children: React.ReactNode
  /** Delay between items in ms. */
  step?: number
  className?: string
  itemClassName?: string
}

/** Wraps each child in <Reveal> with an increasing delay. Server component. */
export function Stagger({ children, step = 90, className, itemClassName }: StaggerProps) {
  return (
    <div className={className}>
      {Children.toArray(children).map((child, i) => (
        <Reveal key={i} delay={i * step} className={itemClassName}>
          {child}
        </Reveal>
      ))}
    </div>
  )
}
