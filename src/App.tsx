import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Envelope } from './components/Envelope/Envelope';
import { WishScreen } from './components/WishScreen/WishScreen';
import { SpecialReveal } from './components/SpecialReveal/SpecialReveal';
import { FloatingParticles } from './components/FloatingParticles/FloatingParticles';
import { revealConfig } from './config';

function App() {
  const [stage, setStage] = useState<'envelope' | 'wishScreen' | 'specialReveal'>('envelope');

  return (
    <>
      <FloatingParticles />
      <AnimatePresence mode="wait">
        {stage === 'envelope' && (
          <Envelope 
            key="envelope"
            recipientName={revealConfig.recipientName}
            onOpen={() => setStage('wishScreen')} 
          />
        )}
        {stage === 'wishScreen' && (
          <WishScreen 
            key="wish-screen"
            config={revealConfig}
            onContinue={() => setStage('specialReveal')}
          />
        )}
        {stage === 'specialReveal' && (
          <SpecialReveal 
            key="special-reveal"
            config={revealConfig}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
