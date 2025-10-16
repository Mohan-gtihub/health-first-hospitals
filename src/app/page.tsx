import { Hero } from "@/components/homepage/hero";
import { KeyFeatures } from "@/components/homepage/key-features";
import { Services } from "@/components/homepage/services";
import { WhyChooseUs } from "@/components/homepage/why-choose-us";
import { DoctorSpotlight } from "@/components/homepage/doctor-spotlight";
import { Testimonials } from "@/components/homepage/testimonials";
import { HealthNews } from "@/components/homepage/health-news";

export default function Home() {
  return (
    <>
      <Hero />
      <KeyFeatures />
      <Services />
      <WhyChooseUs />
      <DoctorSpotlight />
      <Testimonials />
      <HealthNews />
    </>
  );
}
