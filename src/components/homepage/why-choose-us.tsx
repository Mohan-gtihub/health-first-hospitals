import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const benefits = [
  "High Grade Fully Automatic Equipment",
  "Fast Reports in Hours, Not Days",
  "Free Sample Collection @ Home",
  "Patient-Centric Approach",
  "Accredited and Certified Labs",
];

export function WhyChooseUs() {
  const chooseUsImage = PlaceHolderImages.find(p => p.id === 'why-choose-us-equipment');
  
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Why Patients Trust Health First
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our commitment to quality, speed, and patient care sets us apart.
            </p>
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <CheckCircle2 className="mr-3 h-6 w-6 shrink-0 text-success" />
                  <span className="font-medium text-foreground/90">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2">
            {chooseUsImage && (
              <Image
                src={chooseUsImage.imageUrl}
                alt={chooseUsImage.description}
                width={600}
                height={600}
                className="rounded-lg shadow-2xl object-cover aspect-square"
                data-ai-hint={chooseUsImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
