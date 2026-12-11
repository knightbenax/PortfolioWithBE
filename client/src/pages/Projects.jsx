import { useEffect, useState } from "react";
import { api } from "../api";
import PageIntro from "../components/PageIntro";

export default function Projects() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/projects")
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <PageIntro
        eyebrow="PROJECTS"
        title="Selected work."
        text="A few software products that demonstrate my interests, skills and approach to building."
      />

      <section className="project-list section">
        {loading && <p>Loading projects…</p>}
        {error && <p className="form-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p>No projects have been published yet.</p>
        )}
        {items.map((project, index) => (
          <article className="project-card" key={project._id || project.title}>
            <div
              className="project-visual"
              aria-label={`${project.title} project graphic`}
            >
              <div className="project-number">0{index + 1}</div>
              <div className="project-icon">{project.icon}</div>
              <div className="project-lines" />
            </div>

            <div className="project-content">
              <p className="project-type">{project.type || "Project"}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="project-details">
                <div>
                  <strong>My Role</strong>
                  <span>{project.role || "—"}</span>
                </div>
                <div>
                  <strong>Outcome</strong>
                  <span>{project.outcome || project.description}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
