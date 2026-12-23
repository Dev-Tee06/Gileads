import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyContact from './components/StickyContact';
import SqueegeeTransition from './components/SqueegeeTransition';

import HomePage from './pages/HomePage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import LaundryPage from './pages/LaundryPage';
import PricingPage from './pages/PricingPage';
import TipsPage from './pages/TipsPage';
import BookingPage from './pages/BookingPage';
import SubscriptionPage from './pages/SubscriptionPage';
import IndustrialWaitlistPage from './pages/IndustrialWaitlistPage';
import ThankYouPage from './pages/ThankYouPage';
import NotFoundPage from './pages/NotFoundPage';

import { SERVICES } from './data/siteData';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white text-[#10233F]">
        <SqueegeeTransition />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesOverviewPage />} />
            {SERVICES.map((svc) => (
              <Route
                key={svc.slug}
                path={svc.route}
                element={<ServiceDetailPage slug={svc.slug} />}
              />
            ))}
            <Route path="/laundry" element={<LaundryPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/tips" element={<TipsPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/subscription" element={<SubscriptionPage />} />
            <Route path="/industrial-waitlist" element={<IndustrialWaitlistPage />} />
            <Route path="/thank-you/booking" element={<ThankYouPage type="booking" />} />
            <Route path="/thank-you/subscription" element={<ThankYouPage type="subscription" />} />
            <Route path="/thank-you/waitlist" element={<ThankYouPage type="waitlist" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <StickyContact />
      </div>
    </BrowserRouter>
  );
}
