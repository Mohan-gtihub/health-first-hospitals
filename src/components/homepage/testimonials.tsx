"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    quote: "The care and attention I received at Health First were exceptional. The staff was professional and compassionate, and the facilities are top-notch. I highly recommend them.",
    name: "Sarah L.",
    rating: 5,
  },
  {
    quote: "Finding a good doctor was so easy with their online directory. The entire process, from booking an appointment to the consultation, was seamless. Truly a patient-first hospital.",
    name: "Michael B.",
    rating: 5,
  },
  {
    quote: "The diagnostic team was incredibly efficient. I got my reports back much faster than I expected, which was a huge relief. Thank you, Health First!",
    name: "Jessica P.",
    rating: 5,
  },
  {
    quote: "A wonderful experience from start to finish. The nurses were attentive and the doctors were thorough. I felt safe and well-cared for throughout my stay.",
    name: "Emily R.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proud to have earned the trust of our community.
          </p>
        </div>
        <Carousel
          opts={{ align: "start", loop: true }}
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4 h-full">
                  <Card className="h-full shadow-md">
                    <CardContent className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex gap-1 mb-4">
                          {Array(testimonial.rating).fill(0).map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                        <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                      </div>
                      <p className="mt-6 font-semibold text-right">- {testimonial.name}</p>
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
