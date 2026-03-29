import Header from './components/Header'
import About from './components/About'
import DigitalTwin from './components/DigitalTwin'
import Works from './components/Works'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="bg-decoration"></div>
      <Header />
      <About />
      <DigitalTwin />
      <Works />
      <Contact />
    </div>
  )
}

export default App
