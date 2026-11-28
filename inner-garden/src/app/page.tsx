import { About } from "@/components/sections/about"
import { BreathingMoment } from "@/components/sections/breathing-moment"
import { CoreExperience } from "@/components/sections/core-experience"
import { EmotionalConnection } from "@/components/sections/emotional-connection"
import { Faq } from "@/components/sections/faq"
import { FirstJourney } from "@/components/sections/first-journey"
import { Founder } from "@/components/sections/founder"
import { FoundingMembers } from "@/components/sections/founding-members"
import { Hero } from "@/components/sections/hero"
import { Interlude } from "@/components/sections/interlude"
import { LeadCapture } from "@/components/sections/lead-capture"
import { Philosophy } from "@/components/sections/philosophy"
import { interludes } from "@/config/content"

/**
 * Landing page – section order follows the user journey (PRD §8–9).
 * Meditative pacing (ADR-016): a breathing moment after the recognition
 * section, and two quiet interludes that let the reader pause between dense sections.
 */
export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <EmotionalConnection />
      <BreathingMoment />
      <About />
      <Interlude text={interludes.afterAbout} photo="grasses" />
      <CoreExperience />
      <FirstJourney />
      <Philosophy />
      <Founder />
      <FoundingMembers />
      <Faq />
      <Interlude text={interludes.beforeJoin} />
      <LeadCapture />
    </main>
  )
}
