import HeroSection from "../components/HeroSection";
import ServicesResume from "../components/ServicesResume";
import StepByStep from "../components/StepByStep";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <div className="bg-base-100 min-h-screen">
      <div data-aos="fade-down" data-aos-duration="800">
        <HeroSection />
      </div>

      <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
        <ServicesResume />
      </div>

      <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
        <StepByStep />
      </div>

      <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
        <Testimonials />
      </div>
    </div>
  );
}
