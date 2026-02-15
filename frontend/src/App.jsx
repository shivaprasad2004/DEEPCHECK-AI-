import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardHistory from './pages/DashboardHistory';
import DashboardSettings from './pages/DashboardSettings';
import AnalysisDetail from './pages/AnalysisDetail';
import Technology from './pages/Technology';
import About from './pages/About';
import Research from './pages/Research';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Docs from './pages/Docs';
import Introduction from './pages/docs/Introduction';
import Authentication from './pages/docs/Authentication';
import RateLimits from './pages/docs/RateLimits';
import PostAnalyse from './pages/docs/PostAnalyse';
import GetAnalysis from './pages/docs/GetAnalysis';
import WebhookVerify from './pages/docs/WebhookVerify';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthSuccess from './pages/AuthSuccess';
import ProtectedRoute from './components/ProtectedRoute';
import Privacy from './pages/Privacy';
import TermsOfService from './pages/TermsOfService';
import PageTransition from './components/PageTransition';

import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './pages/NotFound';

const AuthenticatedRedirect = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  const location = useLocation();

  if (token && user) {
    const publicRoutes = ['/login', '/signup'];
    if (publicRoutes.includes(location.pathname)) {
      return <Navigate to="/dashboard/overview" replace />;
    }
  }

  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname.split('/')[1] || 'root'}>
        {/* Public Landing Routes */}
        <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
        <Route path="/technology" element={<PageTransition><Technology /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/research" element={<PageTransition><Research /></PageTransition>} />
        <Route path="/pricing" element={<PageTransition><Pricing /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        {/* API Docs Routes */}
        <Route path="/docs" element={<PageTransition><Introduction /></PageTransition>} />
        <Route path="/docs/auth" element={<PageTransition><Authentication /></PageTransition>} />
        <Route path="/docs/rate-limits" element={<PageTransition><RateLimits /></PageTransition>} />
        <Route path="/docs/endpoints/analyze" element={<PageTransition><PostAnalyse /></PageTransition>} />
        <Route path="/docs/endpoints/get-analysis" element={<PageTransition><GetAnalysis /></PageTransition>} />
        <Route path="/docs/endpoints/webhook-verify" element={<PageTransition><WebhookVerify /></PageTransition>} />
        
        {/* Auth Routes */}
        <Route path="/login" element={
          <AuthenticatedRedirect>
            <PageTransition><Login /></PageTransition>
          </AuthenticatedRedirect>
        } />
        
        <Route path="/signup" element={
          <AuthenticatedRedirect>
            <PageTransition><Signup /></PageTransition>
          </AuthenticatedRedirect>
        } />

        {/* Protected Dashboard Routes */}
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute>
              <PageTransition><Dashboard /></PageTransition>
            </ProtectedRoute>
          } 
        >
          {/* Default to overview when visiting /dashboard */}
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<DashboardOverview />} />
          <Route path="history" element={<DashboardHistory />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
        
        <Route 
          path="/analysis/:id" 
          element={
            <ProtectedRoute>
              <PageTransition><AnalysisDetail /></PageTransition>
            </ProtectedRoute>
          } 
        />

        {/* Legal & Success Routes */}
        <Route path="/auth-success" element={<PageTransition><AuthSuccess /></PageTransition>} />
        <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
        <Route path="/terms" element={<PageTransition><TermsOfService /></PageTransition>} />
        
        {/* 404 Page */}
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
          <Navbar />
          <AnimatedRoutes />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
