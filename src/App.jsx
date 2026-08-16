import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import PromoBanner from './components/PromoBanner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AccountDeletion from './pages/AccountDeletion';

function App() {
  return (
    <>
      <ScrollToTop />
      <PromoBanner />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/account-deletion" element={<AccountDeletion />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
