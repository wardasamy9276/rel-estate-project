import HeroSection from "./HeroSction";
import Hero from "./Hero";
import PropertiesCard from "./PropertiesCard";
import FAQSection from "./FAQSection";
import PropertiesSlider from "./propertiesSlider";
import FeatureTag from "./FeatureTag";
import PropertyAccordion from "./PropertyAccordion";
import PropertyHorizontal from "./PropertyHorizontal";
import InteractivePropertyTimeline from "./InteractivePropertyTimeline";
import InteractivePropertyFlow from "./InteractivePropertyFlow";
import BookingForm from "./BookingForm";
import InstallmentPlans from "./InstallmentPlans";
import PaymentCalculator from "./PaymentCalculator";
import CashSystem from "./CashSystem";
import DeliveryPage from "../about/DeliveryPage";

function Home() {
  return (
    <div className="space-y-16">
      <HeroSection />
      {/* <Dashboard /> */}
      <Hero />

      <PropertiesCard />
      <FeatureTag />
      <PropertyAccordion />
      {/* <PropertyHorizontal /> */}
      <PropertiesSlider />
      <InteractivePropertyTimeline />
      <InteractivePropertyFlow />
      <FAQSection />
      <DeliveryPage />
      <PaymentCalculator />
      <InstallmentPlans />
      <CashSystem />
      <BookingForm />
    </div>
  );
}

export default Home;
