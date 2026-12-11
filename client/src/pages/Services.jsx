import { NavLink } from "react-router-dom";
import PageIntro from "../components/PageIntro";

const services = [
  {
    title: "Web Development",
    text: "Responsive websites and web applications built with modern JavaScript and React.",
    icon: "01"
  },
  {
    title: "Mobile Applications",
    text: "Native iOS applications with thoughtful interfaces, platform integrations and polished user experiences.",
    icon: "02"
  },
  {
    title: "Software Product Development",
    text: "From product concept and architecture to implementation, testing and deployment.",
    icon: "03"
  },
  {
    title: "UI & UX Design",
    text: "Simple, purposeful interfaces that make complex software easier to understand and use.",
    icon: "04"
  }
];

export default function Services() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="SERVICES"
        title="What I can build."
        text="Software development services focused on useful products and clear digital experiences."
      />

      <section className="service-grid section">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <span className="service-number">{service.icon}</span>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <span className="service-arrow">↗</span>
          </article>
        ))}
      </section>

      <section className="services-banner section">
        <div>
          <p className="eyebrow">LET'S BUILD</p>
          <h2>Have an idea that needs to become software?</h2>
        </div>
        <NavLink className="button primary" to="/contact">
          Get in Touch →
        </NavLink>
      </section>
    </div>
  );
}
