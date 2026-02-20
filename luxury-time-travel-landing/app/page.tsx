import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { DestinationCards } from "@/components/destination-cards"
import { ExperienceSection } from "@/components/experience-section"
import { PersonalizationQuiz } from "@/components/personalization-quiz"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"
import { ChatbotWidget } from "@/components/chatbot-widget"

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <DestinationCards />
      <ExperienceSection />
      <PersonalizationQuiz />
      <BookingSection />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
