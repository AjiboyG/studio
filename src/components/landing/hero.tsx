import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="py-20 md:py-32">
      <div className="container text-center animate-in fade-in duration-1000">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Guiding Your Path with Faith and Light
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
          Discover a community dedicated to spiritual growth, healing, and purpose. We're here to support you on your journey, offering a beacon of hope in times of darkness.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
            Request a Prayer Session
          </Button>
          <Button size="lg" variant="outline" className="bg-background/50">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
