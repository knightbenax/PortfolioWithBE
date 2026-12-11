import { NavLink } from "react-router-dom";
import PageIntro from "../components/PageIntro";

export default function NotFound() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="404"
        title="Page not found."
        text="The page you requested could not be found."
      />
      <div className="button-row">
        <NavLink className="button primary" to="/">
          Return Home →
        </NavLink>
      </div>
    </div>
  );
}
