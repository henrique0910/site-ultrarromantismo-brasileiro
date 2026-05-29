import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ParticlesEffect } from './components/ParticlesEffect';
import { Home } from './components/pages/Home';
import { LordByron } from './components/pages/LordByron';
import { AlvaresDeAzevedo } from './components/pages/AlvaresDeAzevedo';
import { CasimiroDeAbreu } from './components/pages/CasimiroDeAbreu';
import { Caracteristicas } from './components/pages/Caracteristicas';
import { Comparacao } from './components/pages/Comparacao';
import { Galeria } from './components/pages/Galeria';
import { Timeline } from './components/pages/Timeline';
import { Curiosidades } from './components/pages/Curiosidades';
import { Quiz } from './components/pages/Quiz';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-black-absolute text-ghost-white">
        <ParticlesEffect />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lord-byron" element={<LordByron />} />
            <Route path="/alvares-de-azevedo" element={<AlvaresDeAzevedo />} />
            <Route path="/casimiro-de-abreu" element={<CasimiroDeAbreu />} />
            <Route path="/caracteristicas" element={<Caracteristicas />} />
            <Route path="/comparacao" element={<Comparacao />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/curiosidades" element={<Curiosidades />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
