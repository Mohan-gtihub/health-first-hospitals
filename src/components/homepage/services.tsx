import { Heart, Bone, Baby, Brain, Eye, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MoveRight } from "lucide-react";

const services = [
  { icon: Heart, name: "Cardiology", description: "Expert care for your heart." },
  { icon: Bone, name: "Orthopaedics", description: "Treating bones, joints, and muscles." },
  { icon: Baby, name: "Gynaecology", description: "Comprehensive women's health." },
  { icon: Brain, name: "Neurology", description: "Specialized brain and nerve care." },
  { icon: Eye, name: "Ophthalmology", description: "Advanced vision and eye care." },
  { icon: Stethoscope, name: "General Medicine", description: "Primary care for all ages." },
];

export function Services() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Comprehensive Medical Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We offer a wide range of specialized medical services to meet your health needs.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.name} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="pt-4">{service.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/services">View All Services <MoveRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
