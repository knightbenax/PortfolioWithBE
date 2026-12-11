import { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { api, getSession, saveSession } from "./api";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const AuthForm = lazy(() => import("./pages/AuthForm"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const [session, setSession] = useState(() => getSession());

  function updateSession(nextSession) {
    saveSession(nextSession);
    setSession(nextSession);
  }

  async function signout() {
    try {
      if (session?.token) {
        await api("/auth/signout", { method: "GET", token: session.token });
      }
    } catch (error) {
      console.warn("Could not notify the server about signout:", error.message);
    }
    updateSession(null);
  }

  return (
    <div className="site-shell">
      <Header session={session} onSignout={signout} />
      <main>
        <Suspense
          fallback={
            <div className="page">
              <p>Loading…</p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education session={session} />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/signin"
              element={<AuthForm mode="signin" onSession={updateSession} />}
            />
            <Route
              path="/signup"
              element={<AuthForm mode="signup" onSession={updateSession} />}
            />
            <Route
              path="/admin"
              element={<AdminDashboard session={session} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
