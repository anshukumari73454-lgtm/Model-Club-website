import SectionTitle from "../ui/SectionTitle";
import "./About.css";

// The small "pill" labels shown under the text. Edit freely.
const highlights = [
  "Workshops",
  "Seminars",
  "Guest Lectures",
  "Competitions",
  "Annual Tech Fest",
];

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionTitle label="Who We Are" title="About the Club" />

        {/* TODO: replace both paragraphs with your club's real story */}
        <div className="about__text">
          <p>
            Model Club is the technical club of our college, run by students who
            love to learn, build and share ideas. We turn curiosity into skills
            through hands-on activities that go beyond the classroom.
          </p>
          <p>
            Whether you are a first-year student or close to graduating, there
            is a place for you here. Attend a session, join a team, or help
            organise the next big event.
          </p>
        </div>

        <ul className="about__chips">
          {highlights.map((item) => (
            <li key={item} className="about__chip">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;