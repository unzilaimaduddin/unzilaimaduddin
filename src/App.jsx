import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Skills from "./components/Skills";
import About from "./components/About2";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <hr className="section-divider" />
      <About />
      <Skills />
      <Projects />
      <hr className="section-divider" />
      <Contact />
    </>
  )
}

export default App