"use client"

import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { breathing } from "@/config/content"
import { cn } from "@/lib/utils"

type Phase = "idle" | "inhale" | "exhale" | "done"

/**
 * "Breathing moment" – a short, user-started paced-breathing invitation (~6 breaths/min).
 * - Never starts by itself; stops automatically after `cycles`, and can be stopped anytime.
 * - The phase word is announced politely to screen readers (the user started it).
 * - Reduced motion: the circle stays still; the words alone guide the breath.
 * Layout: text + controls beside the circle on desktop, so the whole exercise fits in ONE
 * viewport – the button is never far from the circle it controls (found in browser testing).
 */
export function BreathingPause({ intro }: { intro: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle")
  const timers = useRef<number[]>([])

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  const start = () => {
    clear()
    const { inhaleMs, exhaleMs, cycles } = breathing
    const cycle = inhaleMs + exhaleMs
    for (let i = 0; i < cycles; i++) {
      timers.current.push(window.setTimeout(() => setPhase("inhale"), i * cycle))
      timers.current.push(window.setTimeout(() => setPhase("exhale"), i * cycle + inhaleMs))
    }
    timers.current.push(window.setTimeout(() => setPhase("done"), cycles * cycle))
    setPhase("inhale")
  }

  const stop = () => {
    clear()
    setPhase("idle")
  }

  useEffect(() => clear, [])

  const running = phase === "inhale" || phase === "exhale"
  const label =
    phase === "inhale" ? breathing.inhale : phase === "exhale" ? breathing.exhale : phase === "done" ? breathing.done : breathing.idle

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-start">
        {intro}
        <p aria-live="polite" className="min-h-[1.6em] font-heading text-h3 text-primary-strong">
          {label}
        </p>
        {running ? (
          <Button variant="outline" size="lg" onClick={stop}>
            {breathing.stop}
          </Button>
        ) : (
          <Button variant="default" size="lg" onClick={start}>
            {phase === "done" ? breathing.again : breathing.start}
          </Button>
        )}
      </div>

      {/* the breathing circle: expands on inhale, softens back on exhale */}
      <div className="relative mx-auto grid size-56 place-items-center sm:size-64 lg:size-72" aria-hidden="true">
        <div className="absolute inset-0 rounded-full bg-secondary/25" />
        <div
          className={cn(
            "breath-circle absolute inset-6 rounded-full bg-[radial-gradient(circle_at_40%_35%,var(--brand-secondary-soft),var(--brand-secondary))]",
            phase === "inhale" && "is-inhale",
            phase === "exhale" && "is-exhale"
          )}
          style={
            {
              "--inhale-ms": `${breathing.inhaleMs}ms`,
              "--exhale-ms": `${breathing.exhaleMs}ms`,
            } as React.CSSProperties
          }
        />
        <svg viewBox="0 0 40 28" className="relative w-12 fill-primary/70">
          <path d="M2 26C6 10 20 2 38 2 34 18 20 26 2 26Z" />
        </svg>
      </div>
    </div>
  )
}
