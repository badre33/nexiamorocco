import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import AdminRoute from "@/components/auth/AdminRoute";
import SeoManager from "@/components/SeoManager";
import ConversionTracker from "@/components/ConversionTracker";
import ClarityNavigation from "@/components/ClarityNavigation";
import Index from "./pages/Index";

// Public pages
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const EquipeDirecteante = lazy(() => import("./pages/EquipeDirecteante"));
const EtudesDeCas = lazy(() => import("./pages/EtudesDeCas"));
const Insights = lazy(() => import("./pages/Insights"));
const MedicamentArticle = lazy(() => import("./pages/MedicamentArticle"));
const InsightArticle = lazy(() => import("./pages/InsightArticle"));
const TangierOffice = lazy(() => import("./pages/TangierOffice"));
const EnServiceLanding = lazy(() => import("./pages/EnServiceLanding"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const ServiceLanding = lazy(() => import("./pages/ServiceLanding"));

// Auth pages
const Login = lazy(() => import("./pages/auth/Login"));

// Back-office pages
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const ContactRequests = lazy(() => import("./pages/admin/ContactRequests"));
const LinkedInManager = lazy(() => import("./pages/admin/LinkedInManager"));

const App = () => (
  <LanguageProvider>
    <Toaster />
    <BrowserRouter>
      <SeoManager />
      <ConversionTracker />
      <ClarityNavigation>
      <Suspense fallback={<div role="status" aria-live="polite" className="min-h-screen" />}>
        <Routes>
          {/* Public site */}
          <Route path="/" element={<Index />} />
          <Route path="/domaines-expertise" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/equipe-dirigeante" element={<EquipeDirecteante />} />
          <Route path="/perspectives-mondiales" element={<Insights />} />
          <Route path="/perspectives-mondiales/cout-medicaments-maroc" element={<MedicamentArticle />} />
          <Route path="/perspectives-mondiales/:slug" element={<InsightArticle />} />
          <Route path="/en/:slug" element={<EnServiceLanding />} />
          <Route path="/etudes-de-cas" element={<EtudesDeCas />} />
          <Route path="/bureau-tanger" element={<TangierOffice />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/merci" element={<ThankYou />} />
          <Route path="/:slug" element={<ServiceLanding />} />

          {/* Back-office (Netlify Functions + Blobs, mono-utilisateur) */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/auth/login" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/contacts" element={<AdminRoute><ContactRequests /></AdminRoute>} />
          <Route path="/admin/linkedin" element={<AdminRoute><LinkedInManager /></AdminRoute>} />
          <Route path="/collaborateurs" element={<Navigate to="/admin" replace />} />
          <Route path="/portail-client" element={<Navigate to="/admin" replace />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </ClarityNavigation>
    </BrowserRouter>
  </LanguageProvider>
);

export default App;
