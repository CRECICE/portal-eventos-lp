import { Header } from "@/components/header"
import { HeroBanner } from "@/components/hero-banner"
import { EventList } from "@/components/event-list"
import { ValidationForm } from "@/components/validation-form"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { eventoAtual, eventosMock } from "@/lib/data"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroBanner evento={eventoAtual} />
        <EventList eventos={eventosMock} destaqueId={eventoAtual.id} />
        <ValidationForm />
        <FAQSection />
      </main>
      <Footer />
    </div>
  )
}
