"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"

const destinations = [
  {
    era: "1889 CE",
    title: "Paris 1889",
    subtitle: "Belle Epoque",
    description:
      "Witness the inauguration of the Eiffel Tower at the Universal Exhibition. Immerse yourself in Parisian elegance at the height of the Belle Epoque era.",
    bullets: ["Universal Exhibition", "Eiffel Tower inauguration", "Parisian elegance"],
    image: "/images/paris-1889.jpg",
    price: "Starting at \u20AC48,000",
    duration: "6 Days",
  },
  {
    era: "-65M Years",
    title: "Cretaceous",
    subtitle: "Prehistoric Expedition",
    description:
      "Observe dinosaurs in their natural habitat on a secured scientific expedition. Experience prehistoric wildlife in Earth's most dramatic epoch.",
    bullets: [
      "Dinosaurs observation",
      "Prehistoric wildlife",
      "Secured scientific expedition",
    ],
    image: "/images/cretaceous.jpg",
    price: "Starting at \u20AC95,000",
    duration: "5 Days",
  },
  {
    era: "1504 CE",
    title: "Florence 1504",
    subtitle: "Renaissance",
    description:
      "Enter the world of Michelangelo during the artistic revolution. Witness the humanist movement that reshaped western civilization forever.",
    bullets: ["Michelangelo era", "Artistic revolution", "Humanist movement"],
    image: "/images/renaissance-florence.jpg",
    price: "Starting at \u20AC62,000",
    duration: "7 Days",
  },
]

export function DestinationCards() {
  return (
    <section id="destinations" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Curated Journeys
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl lg:text-6xl">
            <span className="text-balance">Choose Your Era</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Each destination is meticulously crafted for an immersive,
            once-in-a-lifetime experience through time.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {destinations.map((dest) => (
            <article
              key={dest.title}
              className="group relative flex flex-col overflow-hidden border border-border bg-card transition-all duration-600 hover:border-primary/40"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={dest.image}
                  alt={`${dest.title} - ${dest.subtitle}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-background/20 transition-opacity duration-500 group-hover:opacity-0" />
                {/* Era badge */}
                <div className="absolute left-5 top-5 border border-primary/60 bg-background/80 px-3 py-1 backdrop-blur-sm">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary">
                    {dest.era}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-7">
                <p className="mb-1 text-[10px] uppercase tracking-[0.3em] text-primary">
                  {dest.subtitle}
                </p>
                <h3 className="font-serif text-2xl font-light text-foreground">
                  {dest.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {dest.description}
                </p>
                <ul className="mt-4 flex flex-1 flex-col gap-1.5">
                  {dest.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Meta */}
                <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
                  <div>
                    <p className="text-xs text-muted-foreground">{dest.duration}</p>
                    <p className="mt-0.5 text-sm font-light text-foreground">
                      {dest.price}
                    </p>
                  </div>
                  <a
                    href="#booking"
                    className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-primary transition-all group-hover:gap-3"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
