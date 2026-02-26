import Navbar from './navbar/Navbar';
import Home from './home/Home';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Footer from './footer/Footer';
import Challenge from './Challenge/Challenge';
import Timeline from './Timeline/Timeline';
import Registration from './Registration/Registration';
import RulesFAQ from './RulesFAQ/RulesFAQ';
import ChallengeForm from './Challenge/Challengeform';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/Timeline" element={<Timeline />} />
        <Route path="/Registration/Registration" element={<Registration />} />
        <Route path="/RulesFAQ" element={<RulesFAQ />} />
        <Route path="/ChallengeForm" element={<ChallengeForm />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
