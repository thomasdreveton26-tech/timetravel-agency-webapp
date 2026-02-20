"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/images/paris-1889.jpg"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-clouds-from-a-mountain-peak-2765/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p
          className={`mb-6 text-xs uppercase tracking-[0.4em] text-primary transition-all duration-[800ms] ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Beyond Time. Beyond Luxury.
        </p>
        <h1
          className={`font-serif text-5xl leading-tight font-light text-foreground transition-all delay-200 duration-[800ms] md:text-7xl lg:text-8xl ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-balance">
            Traverse the Centuries.
            <br />
            <span className="italic text-primary">Live the Impossible.</span>
          </span>
        </h1>
        <p
          className={`mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground transition-all delay-500 duration-[800ms] ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          TimeTravel Agency curates ultra-premium journeys to the most extraordinary
          moments in human history. Step beyond the present and experience the impossible firsthand.
        </p>
        <div
          className={`mt-12 flex flex-col items-center gap-4 transition-all delay-700 duration-[800ms] sm:flex-row sm:justify-center ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="#destinations"
            className="border border-primary bg-primary px-10 py-3.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-all hover:bg-transparent hover:text-primary"
          >
            Discover Destinations
          </a>
          <a
            href="#experience"
            className="border border-border px-10 py-3.5 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            Why Choose Us
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <a
          href="#destinations"
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          aria-label="Scroll to destinations"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
