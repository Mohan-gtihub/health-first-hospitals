import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MoveRight } from "lucide-react";

const doctors = [
  { id: 'doctor-1', name: "Dr. Evelyn Reed", specialty: "Cardiologist", imageId: "doctor-1-portrait" },
  { id: 'doctor-2', name: "Dr. Marcus Chen", specialty: "Orthopaedic Surgeon", imageId: "doctor-2-portrait" },
  { id: 'doctor-3', name: "Dr. Sofia Patel", specialty: "Gynaecologist", imageId: "doctor-3-portrait" },
];

export function DoctorSpotlight() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Meet Our Specialists
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our team of dedicated and experienced doctors is here to provide you with the best care.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => {
            const doctorImage = PlaceHolderImages.find(p => p.id === doctor.imageId);
            return (
              <Card key={doctor.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
                {doctorImage && (
                   <div className="overflow-hidden">
                     <Image
                      src={doctorImage.imageUrl}
                      alt={`Portrait of ${doctor.name}`}
                      width={400}
                      height={400}
                      className="object-cover w-full h-80 transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={doctorImage.imageHint}
                    />
                   </div>
                )}
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="text-primary font-medium">{doctor.specialty}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
         <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/doctors">Meet All Doctors <MoveRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
