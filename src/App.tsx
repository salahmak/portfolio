import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import './styles/variables.css';
import ScrollToTop from './components/ui/ScrollToTop';
import LanguageProvider from './i18n/LanguageProvider';

const CARD_REDIRECT = '/?utm_source=business-card&utm_medium=qr';

function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Business-card QR target. On Vercel, vercel.json redirects /card before the app loads;
                  this route is the same redirect for local dev and any host without that config. */}
              <Route path="/card" element={<Navigate to={CARD_REDIRECT} replace />} />
            </Routes>
          </Layout>
        </Router>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
