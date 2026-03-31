
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CurrentYear from './components/currentYear'
import Header from './components/Header' 

function App() {


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Hello World</h1>
          <CurrentYear/>
          <Header/>

        </div>
       
      </section>

    </>
  )
}

export default App
