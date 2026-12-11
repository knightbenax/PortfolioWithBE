import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { api } from "../api";
import PageIntro from "../components/PageIntro";

function AdminRecord({ record, onEdit, onDelete }) {
  return (
    <article className="admin-record">
      <div>
        <strong>{record.title}</strong>
        <p>{record.description}</p>
      </div>
      <div className="button-row">
        <button className="button secondary" onClick={onEdit}>
          Edit
        </button>
        <button className="button secondary" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default function AdminDashboard({ session }) {
  const [data, setData] = useState({
    projects: [],
    educations: [],
    contacts: []
  });
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refresh, setRefresh] = useState(0);
  const token = session?.token;
  const admin = session?.user?.role === "admin";

  useEffect(() => {
    if (!admin) return;
    Promise.all([
      api("/projects"),
      api("/educations"),
      api("/contacts", { token })
    ])
      .then(([projectsData, educationsData, contactsData]) =>
        setData({
          projects: projectsData,
          educations: educationsData,
          contacts: contactsData
        })
      )
      .catch((err) => setError(err.message));
  }, [admin, refresh, token]);

  if (!admin) {
    return (
      <div className="page">
        <PageIntro
          eyebrow="ADMIN"
          title="Admin access required."
          text="Sign in with an administrator account to manage portfolio records."
        />
        <NavLink className="button primary" to="/signin">
          Sign in
        </NavLink>
      </div>
    );
  }

  async function remove(resource, id) {
    try {
      await api(`/${resource}/${id}`, { method: "DELETE", token });
      setRefresh((value) => value + 1);
      setNotice("Record deleted.");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function save(event) {
    event.preventDefault();
    const { resource, id, ...fields } = draft;
    const body =
      resource === "projects" || resource === "contacts"
        ? fields
        : {
            ...fields,
            firstname: session.user.name.split(" ")[0],
            lastname:
              session.user.name.split(" ").slice(1).join(" ") ||
              session.user.name,
            email: session.user.email
          };
    try {
      await api(`/${resource}${id ? `/${id}` : ""}`, {
        method: id ? "PUT" : "POST",
        body,
        token
      });
      setDraft(null);
      setRefresh((value) => value + 1);
      setNotice("Record saved.");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function openDraft(resource, record = {}) {
    setDraft({
      resource,
      id: record._id,
      title: record.title || "",
      type: record.type || "",
      description: record.description || "",
      role: record.role || "",
      outcome: record.outcome || "",
      icon: record.icon || "",
      completion: record.completion
        ? new Date(record.completion).toISOString().slice(0, 10)
        : "",
      firstname: record.firstname || "",
      lastname: record.lastname || "",
      email: record.email || "",
      phone: record.phone || "",
      message: record.message || ""
    });
    setError("");
  }

  function updateDraft(event) {
    setDraft((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  return (
    <div className="page">
      <PageIntro
        eyebrow="ADMIN"
        title="Manage portfolio content."
        text="Create, edit, and remove projects and education records; review contact messages."
      />
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {notice && <p className="form-notice">{notice}</p>}
      <button className="button primary" onClick={() => openDraft("projects")}>
        Add project
      </button>{" "}
      <button
        className="button secondary"
        onClick={() => openDraft("educations")}
      >
        Add education
      </button>
      {draft && (
        <form className="contact-form admin-form" onSubmit={save}>
          <h2>
            {draft.id ? "Edit" : "New"}{" "}
            {draft.resource === "projects"
              ? "project"
              : draft.resource === "contacts"
                ? "contact"
                : "education"}
          </h2>
          {draft.resource !== "contacts" && (
            <label>
              Title
              <input
                name="title"
                value={draft.title}
                onChange={updateDraft}
                required
              />
            </label>
          )}
          {draft.resource === "projects" ? (
            <>
              <label>
                Type
                <input
                  name="type"
                  value={draft.type}
                  onChange={updateDraft}
                />
              </label>
              <label>
                Description
                <textarea
                  name="description"
                  value={draft.description}
                  onChange={updateDraft}
                  required
                />
              </label>
              <label>
                My role
                <input
                  name="role"
                  value={draft.role}
                  onChange={updateDraft}
                />
              </label>
              <label>
                Outcome
                <input
                  name="outcome"
                  value={draft.outcome}
                  onChange={updateDraft}
                />
              </label>
              <label>
                Icon
                <input
                  name="icon"
                  value={draft.icon}
                  onChange={updateDraft}
                />
              </label>
            </>
          ) : draft.resource === "contacts" ? (
            <>
              <label>
                First name
                <input
                  name="firstname"
                  value={draft.firstname}
                  onChange={updateDraft}
                  required
                />
              </label>
              <label>
                Last name
                <input
                  name="lastname"
                  value={draft.lastname}
                  onChange={updateDraft}
                  required
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={draft.email}
                  onChange={updateDraft}
                  required
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  value={draft.phone}
                  onChange={updateDraft}
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  value={draft.message}
                  onChange={updateDraft}
                  required
                />
              </label>
            </>
          ) : (
            <>
              <label>
                Completion date
                <input
                  name="completion"
                  type="date"
                  value={draft.completion}
                  onChange={updateDraft}
                  required
                />
              </label>
              <label>
                Description
                <textarea
                  name="description"
                  value={draft.description}
                  onChange={updateDraft}
                  required
                />
              </label>
            </>
          )}
          <div className="button-row">
            <button className="button primary">Save</button>
            <button
              type="button"
              className="button secondary"
              onClick={() => setDraft(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      <section className="admin-section">
        <h2>Projects</h2>
        {data.projects.map((record) => (
          <AdminRecord
            key={record._id}
            record={record}
            onEdit={() => openDraft("projects", record)}
            onDelete={() => remove("projects", record._id)}
          />
        ))}
      </section>
      <section className="admin-section">
        <h2>Education</h2>
        {data.educations.map((record) => (
          <AdminRecord
            key={record._id}
            record={record}
            onEdit={() => openDraft("educations", record)}
            onDelete={() => remove("educations", record._id)}
          />
        ))}
      </section>
      <section className="admin-section">
        <h2>Contact messages</h2>
        <button
          className="button secondary"
          onClick={() => openDraft("contacts")}
        >
          Add contact
        </button>
        {data.contacts.map((record) => (
          <article className="admin-record" key={record._id}>
            <div>
              <strong>
                {record.firstname} {record.lastname}
              </strong>
              <p>
                {record.email} · {record.phone}
              </p>
              <p>{record.message}</p>
            </div>
            <div className="button-row">
              <button
                className="button secondary"
                onClick={() => openDraft("contacts", record)}
              >
                Edit
              </button>
              <button
                className="button secondary"
                onClick={() => remove("contacts", record._id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
