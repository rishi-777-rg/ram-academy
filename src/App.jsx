import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Workflow from './sections/Workflow';
import PromptEngineering from './sections/PromptEngineering';
import VideoShowcase from './sections/VideoShowcase';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#080b12', color: '#f1f5f9' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Workflow />
        <PromptEngineering />
        <VideoShowcase />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
