
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PandaAdsHeader from './components/panda-ads/Header';
import PandaAdsFooter from './components/panda-ads/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Newsroom from './pages/Newsroom';
import Partners from './pages/Partners';
import Contact from './pages/Contact';
import PandaAdsHome from './pages/PandaAds';
import PandaAdsSolutions from './pages/PandaAdsSolutions';
import PandaAdsInsights from './pages/PandaAdsInsights';
import PandaAdsMediaKit from './pages/PandaAdsMediaKit';
import PandaAdsCaseStudies from './pages/PandaAdsCaseStudies';
import PandaAdsQuiz from './pages/PandaAdsQuiz';
import Careers from './pages/Careers';

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isPandaAdsPage = location.pathname.startsWith('/panda-ads');

  return (
    <div className="flex flex-col min-h-screen">
      {isPandaAdsPage ? <PandaAdsHeader /> : <Header />}
      <main className="flex-grow">
        {children}
      </main>
      {isPandaAdsPage ? <PandaAdsFooter /> : <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/newsroom" element={<Newsroom />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          
          {/* Panda Ads Sub-site */}
          <Route path="/panda-ads" element={<PandaAdsHome />} />
          <Route path="/panda-ads/solutions" element={<PandaAdsSolutions />} />
          <Route path="/panda-ads/insights" element={<PandaAdsInsights />} />
          <Route path="/panda-ads/media-kit" element={<PandaAdsMediaKit />} />
          <Route path="/panda-ads/case-studies" element={<PandaAdsCaseStudies />} />
          <Route path="/panda-ads/quiz" element={<PandaAdsQuiz />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
};

export default App;
