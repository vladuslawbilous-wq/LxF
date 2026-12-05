import Footer from './components/Footer';
import Navbar from './components/Navbar';
import BarbersPage from './pages/BarbersPage';
import BookingPage from './pages/BookingPage';
import ContactsPage from './pages/ContactsPage';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import FaqSection from './components/FaqSection';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/barbers" element={<BarbersPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/faq" element={<FaqSection />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter> 
);
}