import "./App.css";

import { Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import About from "./about/About";
import Page from "./page/Page";
import Cash from "./page/Cash";
import Booking from "./components/Booking";
import BookingPage from "./components/BookingPage";
import Services from "./services/services";
import Properties from "./properties/Properties";
import FaqPage from "./page/FaqPage";
import ResultsPage from "./page/ResultsPage";
import PropertyPrices from "./page/PropertyPrices";
import Agents from "./agents/agents";
import Bookings from "./page/Bookings";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/page" element={<Page />} />
        <Route path="/cash" element={<Cash />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/bookingPage" element={<BookingPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/faqPage" element={<FaqPage />} />
        <Route path="/resultsPage" element={<ResultsPage />} />
        <Route path="/propertyPrices" element={<PropertyPrices />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </>
  );
}

export default App;
