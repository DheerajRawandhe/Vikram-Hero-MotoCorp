import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NotePage from './pages/NotePage.jsx';
import NotFound from './pages/NotFound.jsx';

// Scroll to the top on a new page, or to the section named in the #hash.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="notes" element={<NotesPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* The note page has its own header, like before */}
        <Route path="note/:id" element={<NotePage />} />
      </Routes>
    </BrowserRouter>
  );
}
