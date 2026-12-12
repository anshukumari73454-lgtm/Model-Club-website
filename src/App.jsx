import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import WhatWeDo from "./components/sections/WhatWeDo";

// Temporary placeholders, replaced in the next steps
const placeholderStyle = { minHeight: "50vh" };

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <WhatWeDo />

        <section id="events" className="section" style={placeholderStyle}>
          <div className="container">
            <h2>Events</h2>
            <p>Events section (placeholder)</p>
          </div>
        </section>

        <section id="team" className="section" style={placeholderStyle}>
          <div className="container">
            <h2>Team</h2>
            <p>Team section (placeholder)</p>
          </div>
        </section>

        <section id="contact" className="section" style={placeholderStyle}>
          <div className="container">
            <h2>Contact</h2>
            <p>Contact section (placeholder)</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;