import React from "react";
import Nav from "./common/Nav";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Work from "./Pages/Work";
import Education from "./Pages/Education";
import Jsprojects from "./Pages/Jsprojects";
import Portfolio from "./Pages/Projects";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <Nav />
      <main className="md:ml-nav">
        <Home />
        <About />
        <Services />
        <Work />
        <Education />
        <Jsprojects />
        <Portfolio />
        <Contact />
      </main>
    </>
  );
}

export default App;
