import Hero from './components/Hero';
import About from './components/About';
import Subjects from './components/Subjects';
import Pricing from './components/Pricing';
import Advantages from './components/Advantages';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Subjects />
      <Pricing />
      <Advantages />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
