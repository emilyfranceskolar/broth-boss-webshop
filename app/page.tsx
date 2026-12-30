import LandingHero from "@/components/landing-hero";
import LandingWorks from "@/components/landing-works";
import LandingBenefits from "@/components/ui/landing-benefits";

export default function LandingPage() {
  return (
    <div>
      <LandingHero />
      <LandingBenefits />
      <LandingWorks />
    </div>
  );
}
