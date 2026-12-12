import logo from "../../assets/images/logo.png";
import Button from "../ui/Button";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        {/* Left side: text */}
        <div className="hero__content">
          <span className="hero__label">Technical Club</span>
          <h1>
            Model <span className="hero__highlight">Club</span>
          </h1>
          <p className="hero__tagline">Be technical by technique</p>
          {/* TODO: replace this sentence with your own club description */}
          <p className="hero__text">
            A student-run community where curious minds learn, build and grow
            together through workshops, talks and technical events.
          </p>
          <div className="hero__buttons">
            <Button href="#events">Explore Events</Button>
            <Button href="#contact" variant="outline">
              Join Us
            </Button>
          </div>
        </div>

        {/* Right side: logo */}
        <div className="hero__visual">
          <img src={logo} alt="Model Club emblem" className="hero__logo" />
        </div>
      </div>
    </section>
  );
}

export default Hero;