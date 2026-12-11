import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { api } from "../api";
import PageIntro from "../components/PageIntro";

export default function AuthForm({ mode, onSession }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const signup = mode === "signup";

  function updateValue(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (signup) await api("/users", { method: "POST", body: values });
      const result = await api("/auth/signin", {
        method: "POST",
        body: { email: values.email, password: values.password }
      });
      onSession(result);
      navigate(result.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <PageIntro
        eyebrow={signup ? "CREATE ACCOUNT" : "WELCOME BACK"}
        title={signup ? "Join the portfolio." : "Sign in."}
        text={
          signup
            ? "Create an account to view portfolio content."
            : "Sign in to your portfolio account."
        }
      />
      <form className="contact-form auth-form" onSubmit={submit}>
        {signup && (
          <label>
            Name
            <input
              name="name"
              value={values.name}
              onChange={updateValue}
              required
              autoComplete="name"
            />
          </label>
        )}
        <label>
          Email
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={updateValue}
            required
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={values.password}
            onChange={updateValue}
            required
            minLength="6"
            autoComplete={signup ? "new-password" : "current-password"}
          />
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button primary" disabled={busy}>
          {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
        </button>
        <p>
          {signup ? "Already have an account?" : "New here?"}{" "}
          <NavLink to={signup ? "/signin" : "/signup"}>
            {signup ? "Sign in" : "Create an account"}
          </NavLink>
        </p>
      </form>
    </div>
  );
}
