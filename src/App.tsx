import { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import CustomCursor from './components/CustomCursor';
import FeaturedProjects from './components/FeaturedProjects';
import Qualifications from './components/Qualifications';
import Experiences from './components/Experiences';
import Skills from './components/Skills';
import Footer from './components/Footer';
import PageLoader from './components/PageLoader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';

    const tryHideLoader = () => {
      if (minElapsed && pageLoaded) {
        setIsLoading(false);
      }
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryHideLoader();
    }, 900);

    const onLoad = () => {
      pageLoaded = true;
      tryHideLoader();
    };

    window.addEventListener('load', onLoad);

    if (document.readyState === 'complete') {
      onLoad();
    }

    return () => {
      window.clearTimeout(minTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {isLoading ? <PageLoader /> : null}
      <CustomCursor />
      <HeroSection />
      <FeaturedProjects />
      <Qualifications />
      <Experiences />
      <Skills />
      <Footer />
    </div>
  );
}

export default App;
