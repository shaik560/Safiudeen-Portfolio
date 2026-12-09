import ArrowButton from "./ArrowButton";
import aboutBlob from "../assets/about-blob.svg";
import portrait from "../assets/profile-portrait.png";
import "../styles/about-clean.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__visual" aria-hidden="true">
        <img className="about__blob" src={aboutBlob} alt="" />
        <div className="about__portrait-frame">
          <img className="about__portrait" src={portrait} alt="" />
        </div>
      </div>

      <div className="about__badge">
        <span />
        About Me
      </div>

      <div className="about__content">
        <h2>Get To Know Me</h2>
        <p>
          UI/UX Designer with <mark className="about__hl">1.5 years</mark> of experience designing{" "}
          <mark className="about__hl">web and mobile interfaces</mark> for agencies, freelance
          clients and my own projects.
        </p>
        <p>
          I take work from <mark className="about__hl">research and wireframes</mark> to{" "}
          <mark className="about__hl">tested prototypes</mark> in
          Figma and Framer. I also build what I design: <mark className="about__hl">responsive Framer sites</mark>{" "}
          and <mark className="about__hl">dashboard UI</mark> handed off to React and Angular
          developers.
        </p>
        <ArrowButton href="#experience" className="about__button">
          More about My Story
        </ArrowButton>
      </div>
    </section>
  );
}
