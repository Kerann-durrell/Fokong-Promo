import Header from './components/header';
import Hero from './components/hero';
import Advantages from './components/avantages';
import HowItWorks from './components/howItWorks';
import Contact from './components/contact';
import Footer from './components/footer';
import PromoList from './components/promolist';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const Home = () => (
  <>
    <Hero />
    <Advantages />
    <HowItWorks />
    <Contact />
  </>
);

function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/codes" element={<PromoList />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;