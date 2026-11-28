import { Children } from "react"

import { Reveal } from "./reveal"

type StaggerProps = {
  children: React.ReactNode
  className?: string
  itemClassName?: string
}

/** Wraps each child in <Reveal> with an increasing index, so items enter one after another. */
export function Stagger({ children, className, itemClassName }: StaggerProps) {
  return (
    <div className={className}>
      {Children.toArray(children).map((child, i) => (
        <Reveal key={i} index={i} className={itemClassName}>
          {child}
        </Reveal>
      ))}
    </div>
  )
}
