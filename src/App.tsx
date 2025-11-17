import { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import InvisiblePain from './components/InvisiblePain';
import GodsSilence from './components/GodsSilence';
import RealStory from './components/RealStory';
import WhatYouWillFind from './components/WhatYouWillFind';
import NotEmptyPromise from './components/NotEmptyPromise';
import Testimonials from './components/Testimonials';
import Guarantee from './components/Guarantee';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <HeroSection />
      <InvisiblePain />
      <GodsSilence />
      <RealStory />
      <WhatYouWillFind />
      <NotEmptyPromise />
      <Testimonials />
      <Guarantee />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
