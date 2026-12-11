import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import PageIntro from "../components/PageIntro";

export default function Contact() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: ""
  });

  function updateValue(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      await api("/contacts", {
        method: "POST",
        body: {
          firstname: values.firstName,
          lastname: values.lastName,
          phone: values.phone,
          email: values.email,
          message: values.message
        }
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setValues({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="page">
      <PageIntro
        eyebrow="CONTACT ME"
        title="Let's start a conversation."
        text="Use the form to send a message or use the contact details below."
      />

      <section className="contact-layout section">
        <aside className="contact-panel">
          <p className="eyebrow">CONTACT INFORMATION</p>
          <div className="contact-item">
            <span>Email</span>
            <a href="mailto:rashefor@my.centennialcollege.ca">
              rashefor@my.centennialcollege.ca
            </a>
          </div>
          <div className="contact-item">
            <span>Phone</span>
            <a href="tel:+10000000000">+1 (000) 000-0000</a>
          </div>
          <div className="contact-item">
            <span>Location</span>
            <strong>Ontario, Canada</strong>
          </div>
        </aside>

        <div className="form-wrap">
          {submitted ? (
            <div className="success-box">
              <span className="success-icon">✓</span>
              <h2>Message sent.</h2>
              <p>
                Thank you for reaching out. Your message has been saved and I
                will get back to you soon.
              </p>
              <div className="button-row">
                <button
                  className="button primary"
                  onClick={() => navigate("/")}
                >
                  Return Home
                </button>
                <button className="button secondary" onClick={resetForm}>
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  First Name
                  <input
                    name="firstName"
                    value={values.firstName}
                    onChange={updateValue}
                    required
                    placeholder="First name"
                  />
                </label>
                <label>
                  Last Name
                  <input
                    name="lastName"
                    value={values.lastName}
                    onChange={updateValue}
                    required
                    placeholder="Last name"
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Contact Number
                  <input
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={updateValue}
                    required
                    placeholder="+1 (000) 000-0000"
                  />
                </label>
                <label>
                  Email Address
                  <input
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={updateValue}
                    required
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label>
                Message
                <textarea
                  name="message"
                  value={values.message}
                  onChange={updateValue}
                  rows="7"
                  required
                  placeholder="How can I help?"
                />
              </label>

              <button
                className="button primary submit-button"
                type="submit"
                disabled={sending}
              >
                {sending ? "Sending…" : "Send Message →"}
              </button>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
