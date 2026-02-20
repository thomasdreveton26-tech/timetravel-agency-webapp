"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Sparkles, Compass } from "lucide-react"

const pillars = [
  {
    icon: Shield,
    title: "Certified Temporal Safety",
    description:
      "Our proprietary chrono-shielding ensures complete temporal isolation. Every journey is certified by the Temporal Ethics Board and supervised by trained quantum navigators.",
  },
  {
    icon: Sparkles,
    title: "Ultra-Premium Experience",
    description:
      "Purpose-built temporal suites blend seamlessly with each era while providing modern amenities. From cuisine to accommodation, every detail is luxuriously curated.",
  },
  {
    icon: Compass,
    title: "Historical Experts & Guides",
    description:
      "Each voyage includes a dedicated historian-guide fluent in the period's language, customs, and hidden treasures. Your personal bridge between eras.",
  },
]

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-y border-border bg-secondary py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Why Choose Us
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl lg:text-6xl">
            <span className="text-balance">An Unparalleled Experience</span>
          </h2>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`group bg-secondary p-10 transition-all duration-700 hover:bg-muted lg:p-14 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: visible ? `${i * 150}ms` : "0ms" }}
            >
              <pillar.icon
                className="mb-6 h-6 w-6 text-primary transition-transform duration-500 group-hover:scale-110"
                strokeWidth={1.5}
              />
              <h3 className="font-serif text-xl font-light text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
