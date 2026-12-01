import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import './styles/variables.css';
import ScrollToTop from './components/ui/ScrollToTop';
import LanguageProvider from './i18n/LanguageProvider';

function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </Layout>
        </Router>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
