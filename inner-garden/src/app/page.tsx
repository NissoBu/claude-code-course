import { About } from "@/components/sections/about"
import { CoreExperience } from "@/components/sections/core-experience"
import { EmotionalConnection } from "@/components/sections/emotional-connection"
import { Faq } from "@/components/sections/faq"
import { FirstJourney } from "@/components/sections/first-journey"
import { Founder } from "@/components/sections/founder"
import { FoundingMembers } from "@/components/sections/founding-members"
import { Hero } from "@/components/sections/hero"
import { LeadCapture } from "@/components/sections/lead-capture"
import { Philosophy } from "@/components/sections/philosophy"

/** Landing page – section order follows the user journey (PRD §8–9). */
export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <EmotionalConnection />
      <About />
      <CoreExperience />
      <FirstJourney />
      <Philosophy />
      <Founder />
      <FoundingMembers />
      <Faq />
      <LeadCapture />
    </main>
  )
}
