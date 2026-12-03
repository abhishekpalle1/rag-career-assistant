import { useEffect } from 'react';
import { AssistantSection } from './sections/AssistantSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';

export default function App() {
  // The page renders client-side, so the browser's native jump to a URL hash
  // (e.g. a shared /#assistant link) runs before the target section exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <main id="main">
        <HeroSection />
        <ExperienceSection />
        <AssistantSection />
      </main>

      <Footer />
    </>
  );
}
