import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AnalysisDetail from './pages/AnalysisDetail';
import Technology from './pages/Technology';
import About from './pages/About';
import Research from './pages/Research';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Docs from './pages/Docs';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthSuccess from './pages/AuthSuccess';
import Introduction from './pages/docs/Introduction';
import Authentication from './pages/docs/Authentication';
import RateLimits from './pages/docs/RateLimits';
import PostAnalyse from './pages/docs/PostAnalyse';
import GetAnalysis from './pages/docs/GetAnalysis';
import WebhookVerify from './pages/docs/WebhookVerify';
import Privacy from './pages/Privacy';
import TermsOfService from './pages/TermsOfService';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analysis/:id" element={<AnalysisDetail />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/about" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/docs" element={<Introduction />} />
          <Route path="/docs/auth" element={<Authentication />} />
          <Route path="/docs/rate-limits" element={<RateLimits />} />
          <Route path="/docs/endpoints/analyse" element={<PostAnalyse />} />
          <Route path="/docs/endpoints/get-analysis" element={<GetAnalysis />} />
          <Route path="/docs/endpoints/webhook-verify" element={<WebhookVerify />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/auth-success" element={<AuthSuccess />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
