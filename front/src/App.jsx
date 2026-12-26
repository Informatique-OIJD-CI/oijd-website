import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Organisation from './pages/Organisation.jsx';
import Departements from './pages/Departements.jsx';
import DepartementDetail from './pages/DepartementDetail.jsx';
import Actualites from './pages/Actualites.jsx';
import ActualiteDetail from './pages/ActualiteDetail.jsx';
import Appels from './pages/Appels.jsx';
import AppelDetail from './pages/AppelDetail.jsx';
import Candidature from './pages/Candidature.jsx';
import Suivi from './pages/Suivi.jsx';
import Connexion from './pages/Connexion.jsx';
import Activation from './pages/Activation.jsx';
import Espace from './pages/Espace.jsx';
import Admin from './pages/admin/Admin.jsx';

/** Revient en haut de page à chaque changement de page (sauf ancre #section). */
function HautDePage() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <HautDePage />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* L'organisation : GET /api/bureau, /api/departements, /api/departements/{slug} */}
        <Route path="/organisation" element={<Organisation />} />
        <Route path="/organisation/departements" element={<Departements />} />
        <Route path="/organisation/departements/:slug" element={<DepartementDetail />} />
        {/* Actualités : GET /api/actualites, /api/actualites/{id} */}
        <Route path="/actualites" element={<Actualites />} />
        <Route path="/actualites/:id" element={<ActualiteDetail />} />
        {/* Appels : GET /api/appels, /api/appels/{id} */}
        <Route path="/appels" element={<Appels />} />
        <Route path="/appels/:id" element={<AppelDetail />} />
        {/* Candidature : POST /api/candidatures, GET /api/candidatures/{numero} */}
        <Route path="/candidature" element={<Candidature />} />
        <Route path="/suivi" element={<Suivi />} />
        {/* Comptes : /api/auth/login, /api/auth/activation, /api/membre/** */}
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/activation" element={<Activation />} />
        <Route path="/espace" element={<Espace />} />
        {/* Administration : /api/admin/** */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/galerie" element={<ComingSoon title="Galerie" />} />
        <Route path="/contact" element={<ComingSoon title="Contact" />} />
        <Route path="*" element={<ComingSoon title="Page introuvable" />} />
      </Routes>
      <Footer />
    </>
  );
}
