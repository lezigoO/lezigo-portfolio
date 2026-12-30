import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { AboutAndTech } from './components/AboutAndTech';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9FF] text-[#19152B]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <AboutAndTech />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
