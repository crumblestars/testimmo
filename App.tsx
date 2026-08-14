import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Toaster } from '@/components/ui/sonner';

import Home from '@/pages/Home';
import Buy from '@/pages/Buy';
import Rent from '@/pages/Rent';
import PropertyDetail from '@/pages/PropertyDetail';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';

const PublicLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Pages publiques */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/acheter" element={<PublicLayout><Buy /></PublicLayout>} />
        <Route path="/louer" element={<PublicLayout><Rent /></PublicLayout>} />
        <Route path="/bien/:id" element={<PublicLayout><PropertyDetail /></PublicLayout>} />
        <Route path="/a-propos" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<PublicLayout><Home /></PublicLayout>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <HashRouter>
    <Toaster position="top-right" richColors />
    <AnimatedRoutes />
  </HashRouter>
);

export default App;
