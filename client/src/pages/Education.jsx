import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { api } from "../api";
import PageIntro from "../components/PageIntro";

export default function Education({ session }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/educations")
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <PageIntro
        eyebrow="EDUCATION"
        title="Education & qualifications."
        text="A place to document academic and professional qualifications."
      />

      <section className="timeline section">
        {loading && <p>Loading education…</p>}
        {error && <p className="form-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p>No education records have been published yet.</p>
        )}
        {items.map((education) => (
          <article className="timeline-item" key={education._id}>
            <span className="timeline-dot" />
            <div>
              <p className="timeline-date">
                {education.completion
                  ? new Date(education.completion).getFullYear()
                  : "EDUCATION"}
              </p>
              <h2>{education.title}</h2>
              <p>{education.description}</p>
            </div>
          </article>
        ))}
      </section>
      {session?.user?.role === "admin" && (
        <p className="admin-hint">
          Manage education records from the{" "}
          <NavLink to="/admin">admin page</NavLink>.
        </p>
      )}
    </div>
  );
}
