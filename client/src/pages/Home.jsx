import { useNavigate } from "react-router-dom";

function InfoCard({ number, title, text }) {
  return (
    <article className="info-card">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">SOFTWARE DEVELOPER · BUILDER · CREATOR</p>
          <h1>
            Building software
            <span> with purpose.</span>
          </h1>
          <p className="hero-copy">
            Hello, I'm Reuben Ashefor. I build software products that combine
            thoughtful design, useful technology and a clear user experience.
          </p>
          <div className="button-row">
            <button className="button primary" onClick={() => navigate("/about")}>
              About Me →
            </button>
            <button className="button secondary" onClick={() => navigate("/projects")}>
              View Projects
            </button>
          </div>
        </div>

        <div className="hero-card" aria-label="Developer introduction">
          <div className="hero-grid">
            <span>REACT</span>
            <span>JAVASCRIPT</span>
            <span>iOS</span>
            <span>PRODUCT</span>
          </div>
          <div className="hero-monogram">BA</div>
          <p>Turning ideas into working software.</p>
        </div>
      </section>

      <section className="mission section">
        <div>
          <p className="eyebrow">MISSION</p>
          <h2>Make technology feel useful, simple and human.</h2>
        </div>
        <div>
          <p>
            I enjoy solving problems through software - from a first product idea
            to the interface people actually use. My goal is to create products
            that are practical, understandable and enjoyable to interact with.
          </p>
          <p className="mission-update">
            Every project is built with automated unit and end-to-end testing,
            continuous integration, and cloud deployment in mind so updates
            reach users reliably.
          </p>
        </div>
      </section>

      <section className="home-cards section">
        <InfoCard number="01" title="Build" text="Turn ideas and requirements into functional software." />
        <InfoCard number="02" title="Design" text="Create interfaces that communicate clearly and feel intentional." />
        <InfoCard number="03" title="Improve" text="Iterate through testing, feedback and continuous refinement." />
      </section>
    </>
  );
}
