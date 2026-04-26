
import './App.css'
import Header from './components/Header.jsx'
import "flag-icons/css/flag-icons.min.css";
import Hero from './components/Hero.jsx';
import Statistics from './components/Statistics.jsx';
import Problem from './components/Problem.jsx';
import Sustainable from './components/Sustainable.jsx';
import Digit from './components/Digit.jsx';
import LatestAtEGov from './components/LatestAtEGov.jsx';
import Footer from './components/Footer.jsx';


function App() {
  

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Statistics/>
        <Problem/>
        <Sustainable/>
        <Digit/>
        <LatestAtEGov/>
      </main>
      <Footer/>
    </>
  )
}

export default App
