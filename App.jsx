import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import './App.css';

const Home        = lazy(() => import('./pages/Home'));
const About       = lazy(() => import('./pages/About'));
const Services    = lazy(() => import('./pages/Services'));
const Contact     = lazy(() => import('./pages/Contact'));
const ApiExplorer = lazy(() => import('./pages/ApiExplorer'));
const UserDetail  = lazy(() => import('./pages/UserDetail'));
const PostDetail  = lazy(() => import('./pages/PostDetail'));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main>
            <Suspense fallback={<Loader message="Loading page..." />}>
              <Routes>
                <Route path="/"             element={<Home />} />
                <Route path="/about"        element={<About />} />
                <Route path="/services"     element={<Services />} />
                <Route path="/api-explorer" element={<ApiExplorer />} />
                <Route path="/contact"      element={<Contact />} />
                <Route path="/user/:id"     element={<UserDetail />} />
                <Route path="/post/:id"     element={<PostDetail />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}
export default App;
