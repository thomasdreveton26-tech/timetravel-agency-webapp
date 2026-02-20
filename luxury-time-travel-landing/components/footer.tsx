export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-wide text-primary">
                TimeTravel
              </span>
              <span className="text-xs font-light uppercase tracking-[0.3em] text-muted-foreground">
                Agency
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Pioneering luxury temporal travel since the founding of the Chrono
              Accords. Every journey, a masterpiece beyond time.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-primary">
                Explore
              </h4>
              <ul className="flex flex-col gap-3">
                {["Destinations", "Experience", "Personalize", "Booking"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-primary">
                Company
              </h4>
              <ul className="flex flex-col gap-3">
                {["About", "Careers", "Ethics", "Press"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-primary">
              Begin Your Journey
            </h4>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Schedule a private consultation with our temporal advisors.
            </p>
            <a
              href="#booking"
              className="inline-block border border-primary px-8 py-3 text-xs uppercase tracking-[0.2em] text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {new Date().getFullYear()} TimeTravel Agency. All timelines reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Temporal Ethics Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
