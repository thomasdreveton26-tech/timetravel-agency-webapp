"use client"

import { useState } from "react"
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react"

const questions = [
  {
    question: "What type of experience are you looking for?",
    options: ["Art & Culture", "Adventure & Nature", "Historical Elegance"],
  },
  {
    question: "Preferred environment?",
    options: ["Vibrant city", "Wild nature", "Artistic atmosphere"],
  },
  {
    question: "Budget range?",
    options: ["\u20AC40k\u201360k", "\u20AC60k\u201380k", "\u20AC80k+"],
  },
]

interface Recommendation {
  destination: string
  era: string
  price: string
  explanation: string
}

function getRecommendation(answers: number[]): Recommendation {
  const [experience, environment, budget] = answers

  // Adventure + Wild nature => Cretaceous
  if (experience === 1 || environment === 1) {
    return {
      destination: "Cretaceous \u2013 65M Years Ago",
      era: "Prehistoric Expedition",
      price: "Starting at \u20AC95,000",
      explanation:
        "Based on your love for adventure and nature, we recommend our Cretaceous expedition. You'll observe dinosaurs in their natural habitat during a secured scientific expedition. The prehistoric wilderness will satisfy your craving for untamed, awe-inspiring environments unlike anything in recorded history.",
    }
  }

  // Art & Culture + Artistic atmosphere => Florence
  if (experience === 0 || environment === 2) {
    if (budget === 2) {
      // High budget but art-inclined still gets Florence at premium tier
      return {
        destination: "Florence 1504 \u2013 Renaissance",
        era: "The Artistic Revolution",
        price: "Starting at \u20AC62,000",
        explanation:
          "Your passion for art and culture makes Renaissance Florence your perfect destination. Walk the streets where Michelangelo sculpted David, witness the humanist movement firsthand, and immerse yourself in the artistic atmosphere that reshaped western civilization. A premium tier upgrade is available for private studio access.",
      }
    }
    return {
      destination: "Florence 1504 \u2013 Renaissance",
      era: "The Artistic Revolution",
      price: "Starting at \u20AC62,000",
      explanation:
        "Your passion for art and culture makes Renaissance Florence your ideal match. Experience the artistic revolution of 1504 firsthand \u2014 from Michelangelo's studio to the vibrant piazzas of the humanist movement. Every cobblestone tells a story of creativity reborn.",
    }
  }

  // Historical Elegance + Vibrant city => Paris
  return {
    destination: "Paris 1889 \u2013 Belle Epoque",
    era: "The Universal Exhibition",
    price: "Starting at \u20AC48,000",
    explanation:
      "Your preference for historical elegance and vibrant city life points perfectly to Paris 1889. Witness the inauguration of the Eiffel Tower, stroll through the Universal Exhibition, and experience the unparalleled sophistication of Belle Epoque Parisian society at its most glamorous.",
  }
}

export function PersonalizationQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<Recommendation | null>(null)

  function handleSelect(optionIndex: number) {
    const newAnswers = [...answers]
    newAnswers[step] = optionIndex
    setAnswers(newAnswers)
  }

  function handleNext() {
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setResult(getRecommendation(answers))
    }
  }

  function handleBack() {
    if (step > 0) setStep(step - 1)
  }

  function handleReset() {
    setStep(0)
    setAnswers([])
    setResult(null)
  }

  return (
    <section id="personalize" className="py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Find Your Era
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            <span className="text-balance">Personalize Your Journey</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Answer three quick questions and we will recommend the perfect
            temporal destination for you.
          </p>
        </div>

        {!result ? (
          <div className="border border-border bg-card p-8 md:p-12">
            {/* Progress */}
            <div className="mb-10 flex items-center gap-3">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 transition-colors duration-500 ${
                    i <= step ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-primary">
              Question {step + 1} of {questions.length}
            </p>
            <h3 className="mb-8 font-serif text-2xl font-light text-foreground">
              {questions[step].question}
            </h3>

            <div className="flex flex-col gap-3">
              {questions[step].options.map((option, i) => (
                <button
                  key={option}
                  onClick={() => handleSelect(i)}
                  className={`border px-6 py-4 text-left text-sm transition-all duration-300 ${
                    answers[step] === i
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={step === 0}
                className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={answers[step] === undefined}
                className="flex items-center gap-2 border border-primary bg-primary px-8 py-3 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-all hover:bg-transparent hover:text-primary disabled:opacity-30"
              >
                {step === questions.length - 1 ? "See Result" : "Next"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="border border-primary/40 bg-card p-8 md:p-12">
            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.5} />
              <p className="text-xs uppercase tracking-[0.3em] text-primary">
                Your Ideal Destination
              </p>
            </div>

            <h3 className="font-serif text-3xl font-light text-foreground md:text-4xl">
              {result.destination}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-primary">
              {result.era}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              {result.explanation}
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-foreground">{result.price}</p>
              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="border border-border px-6 py-2.5 text-xs uppercase tracking-[0.15em] text-muted-foreground transition-all hover:border-primary hover:text-primary"
                >
                  Retake Quiz
                </button>
                <a
                  href="#booking"
                  className="border border-primary bg-primary px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-all hover:bg-transparent hover:text-primary"
                >
                  Book This Journey
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
