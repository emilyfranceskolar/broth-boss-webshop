import LandingBenefits from "@/components/landing-benefits";
import LandingHero from "@/components/landing-hero";
import LandingPickUp from "@/components/landing-pick-up";
import LandingRetailers from "@/components/landing-retailers";
import LandingWorks from "@/components/landing-works";

export default function LandingPage() {
  return (
    <div>
      <LandingHero />
      <LandingBenefits />
      <LandingWorks />
      <LandingPickUp />
      <LandingRetailers />
    </div>
  );
}
