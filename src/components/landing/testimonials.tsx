import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "The guidance I received was life-changing. I feel a renewed sense of purpose and peace.",
    name: "Sarah L.",
    title: "Community Member",
    image: PlaceHolderImages.find(p => p.id === 'testimonial-1'),
  },
  {
    quote: "Being part of this ministry has been a true blessing for my family. We've found a spiritual home.",
    name: "Michael B.",
    title: "Family Ministry",
    image: PlaceHolderImages.find(p => p.id === 'testimonial-2'),
  },
  {
    quote: "The weekly studies are so insightful. My faith has deepened in ways I never imagined.",
    name: "Jessica P.",
    title: "Bible Study Attendee",
    image: PlaceHolderImages.find(p => p.id === 'testimonial-3'),
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16">
      <div className="container animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Words of Comfort
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hear from those who have been touched by our ministry.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2">
                  <Card className="h-full flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                      <blockquote className="text-lg italic text-foreground mb-6 flex-grow">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex flex-col items-center">
                        {testimonial.image && (
                          <Avatar className="h-16 w-16 mb-4">
                            <AvatarImage
                              src={testimonial.image.imageUrl}
                              alt={`Photo of ${testimonial.name}`}
                              data-ai-hint={testimonial.image.imageHint}
                            />
                             <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                        <div>
                          <p className="font-semibold text-primary">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
