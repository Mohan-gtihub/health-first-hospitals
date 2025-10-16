import { Ambulance, Stethoscope, FileText, HeartPulse } from "lucide-react";

const features = [
  {
    icon: Ambulance,
    title: "24/7 Emergency Care",
    description: "Always ready for any critical situation.",
  },
  {
    icon: Stethoscope,
    title: "Board-Certified Specialists",
    description: "Expert doctors across all departments.",
  },
  {
    icon: FileText,
    title: "Fast Reports",
    description: "Quick and accurate diagnostic results.",
  },
  {
    icon: HeartPulse,
    title: "Advanced Technology",
    description: "State-of-the-art medical equipment.",
  },
];

export function KeyFeatures() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4">
              <feature.icon className="h-10 w-10 shrink-0 text-primary" />
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
