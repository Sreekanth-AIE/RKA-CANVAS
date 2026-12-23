import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import LogoIntro from '@/components/LogoIntro';
import Home from './pages/Home';
import About from './pages/About';
import Works from './pages/Works';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Instagram from './pages/Instagram';
import NotFound from './pages/NotFound';
import CategoryPage from './pages/works/CategoryPage';
import ProjectDetail from './pages/works/ProjectDetail';

// A link opens the next page at its top; Back and Forward keep the browser's own scroll position.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
};

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/works" element={<Works />} />
      <Route path="/works/:categorySlug" element={<CategoryPage />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="/team" element={<Team />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/instagram" element={<Instagram />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <LogoIntro />
  </BrowserRouter>
);

export default App;
