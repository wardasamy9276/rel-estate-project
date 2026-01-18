import HeroClients from "./HeroClients";
import PaymentMethods from "./PaymentMethods";
import Clients from "./Clients";

import Delivery from "./delivery";
import PropertiesCard from "../home/PropertiesCard";
import InteractivePropertyFlow from "../home/InteractivePropertyFlow";
import DeliverySteps from "../about/deliverySteps ";
import CompletedProjects from "./CompletedProjects";
import Dashboard from "./Dashboard";
export default function About() {
  return (
    <>
      <Dashboard />
      <HeroClients />
      <PaymentMethods />
      <Clients />
      <PropertiesCard />

      <InteractivePropertyFlow />
      <Delivery />
      <DeliverySteps />

      <CompletedProjects />
    </>
  );
}
