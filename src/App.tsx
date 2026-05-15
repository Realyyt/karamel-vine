import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import SignatureDrinks from './components/SignatureDrinks';
import Process from './components/Process';
import SocialProof from './components/SocialProof';
import ClosingCTA from './components/ClosingCTA';
import CustomCursor from './components/CustomCursor';
import WatercolorDivider from './components/WatercolorDivider';

function App() {
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#F5EDD8' }}>
      <CustomCursor />
      <Hero />
      <WatercolorDivider from="#8B1A2C" to="#F5EDD8" />
      <TrustBar />
      <SignatureDrinks />
      <WatercolorDivider from="#F5EDD8" to="#2E5930" />
      <Process />
      <WatercolorDivider from="#2E5930" to="#C97A2A" />
      <SocialProof />
      <WatercolorDivider from="#C97A2A" to="#8B1A2C" />
      <ClosingCTA />
    </div>
  );
}

export default App;
