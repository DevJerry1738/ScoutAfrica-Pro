import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Statistics from './sections/Statistics';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import PlatformPreview from './sections/PlatformPreview';
import HowItWorks from './sections/HowItWorks';
import AIFeatures from './sections/AIFeatures';
import Roadmap from './sections/Roadmap';
import Comparison from './sections/Comparison';
import Partners from './sections/Partners';
import Testimonials from './sections/Testimonials';
import WaitlistCTA from './sections/WaitlistCTA';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <Navbar />

      <main>
        {/* Hero: Dark cinematic */}
        <Hero />

        {/* Statistics: Soft Grey */}
        <Statistics />

        {/* Problem: Warm Sand */}
        <Problem />

        {/* Solution: Warm Sand */}
        <Solution />

        {/* Platform Preview: Dark Navy */}
        <PlatformPreview />

        {/* How It Works: Warm Sand */}
        <HowItWorks />

        {/* AI Features: Soft Grey */}
        <AIFeatures />

        {/* Roadmap: Warm Sand */}
        <Roadmap />

        {/* Comparison: Soft Grey */}
        <Comparison />

        {/* Partners: Warm Sand */}
        <Partners />

        {/* Testimonials: Soft Grey */}
        <Testimonials />

        {/* Waitlist CTA: Image background */}
        <WaitlistCTA />

        {/* FAQ: Warm Sand */}
        <FAQ />

        {/* Contact: Dark Navy */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
