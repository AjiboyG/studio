import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { MinistryPrograms } from "@/components/landing/ministry-programs";
import { Testimonials } from "@/components/landing/testimonials";
import { Footer } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <MinistryPrograms />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
