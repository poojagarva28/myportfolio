import React from "react";
import Nav from "./common/Nav";
import SmoothCursor from "./common/SmoothCursor";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Work from "./Pages/Work";
import Education from "./Pages/Education";
import Jsprojects from "./Pages/Jsprojects";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <SmoothCursor />
      <Nav />
      <main className="md:ml-nav">
        <Home />
        <About />
        <Work />
        <Jsprojects />
        <Services />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;
