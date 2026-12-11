import PageIntro from "../components/PageIntro";

export default function About() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="ABOUT ME"
        title="A developer who likes building things."
        text="A short introduction to the person behind the projects."
      />

      <section className="about-layout section">
        <div className="profile-photo">
          <img
            src="https://www.knightbenax.dev/assets/me.jpg"
            alt="Profile Picture for Reuben Ashefor"
            width={480}
            height={600}
            decoding="async"
          />
        </div>

        <div className="about-copy">
          <p className="lead">
            My name is <strong>Reuben Ashefor</strong>. I am a software
            developer and product builder interested in creating useful digital
            experiences across web, mobile and AI-powered applications.
          </p>
          <p>
            I enjoy working across the full product process: understanding a
            problem, planning the experience, writing the software and refining
            the result. My projects reflect an interest in practical tools,
            clean interfaces and technology that solves real problems.
          </p>
          <p>
            This portfolio highlights selected work, my education and the
            services I can provide as a developer.
          </p>

          <a
            className="button primary inline-button"
            href="/Reuben Bezaleel Ashefor_Resume_Plain.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Resume ↗
          </a>
        </div>
      </section>
    </div>
  );
}
