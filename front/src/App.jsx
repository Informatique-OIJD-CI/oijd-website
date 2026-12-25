import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ComingSoon from './pages/ComingSoon.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/appels" element={<ComingSoon title="Appels & opportunités" />} />
        <Route path="/candidature" element={<ComingSoon title="Déposer une candidature" />} />
        <Route path="/suivi" element={<ComingSoon title="Suivre mon dossier" />} />
        <Route path="/connexion" element={<ComingSoon title="Espace membre" />} />
        <Route path="/contact" element={<ComingSoon title="Contact" />} />
        <Route path="*" element={<ComingSoon title="Page introuvable" />} />
      </Routes>
      <Footer />
    </>
  );
}
