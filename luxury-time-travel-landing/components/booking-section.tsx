"use client"

import { useState } from "react"
import { Send, Check } from "lucide-react"

const destinations = [
  "Paris 1889 \u2013 Belle Epoque",
  "Cretaceous -65M \u2013 Prehistoric Expedition",
  "Florence 1504 \u2013 Renaissance",
]

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false)
  const [destination, setDestination] = useState("")
  const [dates, setDates] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="booking" className="border-t border-border bg-secondary py-32">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center border border-primary">
            <Check className="h-7 w-7 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-3xl font-light text-foreground md:text-4xl">
            <span className="text-balance">Request Transmitted</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Your request has been transmitted to our temporal coordinators.
            We will contact you shortly to begin planning your extraordinary
            journey through time.
          </p>
          <button
            onClick={() => {
              setSubmitted(false)
              setDestination("")
              setDates("")
              setEmail("")
              setMessage("")
            }}
            className="mt-10 border border-border px-8 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            Submit Another Request
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="border-t border-border bg-secondary py-32">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Begin Your Journey
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            <span className="text-balance">Book Your Voyage</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Complete the form below and our temporal coordinators will craft
            your bespoke itinerary.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 border border-border bg-card p-8 md:p-12"
        >
          {/* Destination */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="destination"
              className="text-[10px] uppercase tracking-[0.3em] text-primary"
            >
              Select Destination
            </label>
            <select
              id="destination"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="border border-border bg-secondary px-4 py-3 text-sm text-foreground transition-colors focus:border-primary focus:outline-none"
            >
              <option value="" disabled>
                Choose your era...
              </option>
              {destinations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Travel dates */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="dates"
              className="text-[10px] uppercase tracking-[0.3em] text-primary"
            >
              Preferred Travel Dates
            </label>
            <input
              id="dates"
              type="text"
              required
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder="e.g., March 2026, flexible"
              className="border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-[10px] uppercase tracking-[0.3em] text-primary"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-[10px] uppercase tracking-[0.3em] text-primary"
            >
              Additional Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your interests, preferences, or any special requests..."
              className="resize-none border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-4 flex items-center justify-center gap-3 border border-primary bg-primary px-8 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-all hover:bg-transparent hover:text-primary"
          >
            <Send className="h-4 w-4" />
            Submit Request
          </button>
        </form>
      </div>
    </section>
  )
}
