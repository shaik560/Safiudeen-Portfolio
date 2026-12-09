import ArrowButton from "./ArrowButton";
import aboutBlob from "../assets/about-blob.svg";
import portrait from "../assets/profile-portrait.png";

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
          UI/UX Designer with 1.5 years of experience designing web and mobile interfaces across
          agency, freelance, and self-driven projects. I take projects from user research and
          wireframes to tested, high-fidelity prototypes, and I build what I design: responsive
          Framer sites, and dashboard UI handed off to React and Angular developers.
        </p>
        <p>
          I work in Figma and Framer, with WixStudio, WordPress, Lovable, Dora, Balsamiq and
          Miro/FigJam alongside, and I focus on turning user needs into functional, responsive
          products.
        </p>
        <ArrowButton href="#experience" className="about__button">
          More about My Story
        </ArrowButton>
      </div>
    </section>
  );
}
