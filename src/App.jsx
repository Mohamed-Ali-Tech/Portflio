import "./index.css";
import Home from "./components/home/Home";
import About from "./components/about/About.jsx";
import Skills from "./components/skills/Skills.jsx";
import Projects from "./components/projects/Projects.jsx";
import Nav from "./components/nav/Nav.jsx";
import Contact from "./components/contact/Contact.jsx";
function App() {
  return (
    <>
      <Home />
      <About />
      <Skills />
      <Projects />
      <Nav />
      <Contact />
    </>
  );
}

export default App;
