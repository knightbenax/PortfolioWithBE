import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as apiModule from "../api";
import Footer from "../components/Footer";
import Header from "../components/Header";
import About from "../pages/About";
import AdminDashboard from "../pages/AdminDashboard";
import AuthForm from "../pages/AuthForm";
import Contact from "../pages/Contact";
import Education from "../pages/Education";
import Home from "../pages/Home";
import Projects from "../pages/Projects";
import Services from "../pages/Services";

vi.mock("../api", async () => {
  const actual = await vi.importActual("../api");
  return {
    ...actual,
    api: vi.fn()
  };
});

describe("Portfolio Components & Pages", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders Header links and toggles admin Manage link based on session role", () => {
    const { rerender } = render(
      <MemoryRouter>
        <Header session={null} onSignout={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText("Reuben Ashefor")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projects" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Manage" })).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <Header
          session={{ user: { name: "Admin", role: "admin" }, token: "tok" }}
          onSignout={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Manage" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeInTheDocument();
  });

  it("renders Home hero, mission, and core value cards", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Building software\s*with purpose\./i
    );
    expect(screen.getByText("Build")).toBeInTheDocument();
    expect(screen.getByText("Design")).toBeInTheDocument();
    expect(screen.getByText("Improve")).toBeInTheDocument();
  });

  it("renders About page with profile photo and resume link", () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );

    expect(
      screen.getByAltText("Profile Picture for Reuben Ashefor")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Resume/i })).toHaveAttribute(
      "href",
      "/Reuben Bezaleel Ashefor_Resume_Plain.pdf"
    );
  });

  it("fetches and displays projects on the Projects page", async () => {
    apiModule.api.mockResolvedValueOnce([
      {
        _id: "p1",
        title: "Blark",
        type: "iOS Application",
        description: "A monochrome camera app.",
        role: "iOS Developer",
        outcome: "Shipped to App Store",
        icon: "B"
      }
    ]);

    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading projects/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText("Blark")).toBeInTheDocument();
    });
    expect(screen.getByText("iOS Application")).toBeInTheDocument();
    expect(screen.getByText("Shipped to App Store")).toBeInTheDocument();
  });

  it("fetches and displays education timeline records", async () => {
    apiModule.api.mockResolvedValueOnce([
      {
        _id: "e1",
        title: "Software Engineering Technology",
        completion: "2026-08-15T00:00:00.000Z",
        description: "Centennial College Advanced Diploma"
      }
    ]);

    render(
      <MemoryRouter>
        <Education session={null} />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Software Engineering Technology")
      ).toBeInTheDocument();
    });
    expect(screen.getByText("2026")).toBeInTheDocument();
  });

  it("renders all four offerings on Services page", () => {
    render(
      <MemoryRouter>
        <Services />
      </MemoryRouter>
    );

    expect(screen.getByText("Web Development")).toBeInTheDocument();
    expect(screen.getByText("Mobile Applications")).toBeInTheDocument();
    expect(screen.getByText("Software Product Development")).toBeInTheDocument();
    expect(screen.getByText("UI & UX Design")).toBeInTheDocument();
  });

  it("submits Contact form and shows confirmation state", async () => {
    const user = userEvent.setup();
    apiModule.api.mockResolvedValueOnce({ _id: "c1" });

    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText("First name"), "Jane");
    await user.type(screen.getByPlaceholderText("Last name"), "Doe");
    await user.type(
      screen.getByPlaceholderText("+1 (000) 000-0000"),
      "416-555-0199"
    );
    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "jane@example.com"
    );
    await user.type(
      screen.getByPlaceholderText("How can I help?"),
      "Interested in collaborating on a web project."
    );
    await user.click(screen.getByRole("button", { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText("Message sent.")).toBeInTheDocument();
    });
    expect(apiModule.api).toHaveBeenCalledWith("/contacts", {
      method: "POST",
      body: {
        firstname: "Jane",
        lastname: "Doe",
        phone: "416-555-0199",
        email: "jane@example.com",
        message: "Interested in collaborating on a web project."
      }
    });
  });

  it("defers Spotify iframe loading in Footer until requested", async () => {
    const user = userEvent.setup();
    render(<Footer />);

    expect(screen.queryByTestId("embed-iframe")).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Load Spotify Player" })
    );
    expect(screen.getByTestId("embed-iframe")).toHaveAttribute(
      "title",
      "Reuben Ashefor Coding Playlist on Spotify"
    );
  });

  it("handles AuthForm signin and protects AdminDashboard for non-admins", async () => {
    const user = userEvent.setup();
    const onSession = vi.fn();
    apiModule.api.mockResolvedValueOnce({
      token: "jwt-token",
      user: { name: "Tester", email: "test@example.com", role: "user" }
    });

    render(
      <MemoryRouter>
        <AuthForm mode="signin" onSession={onSession} />
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Password"), "secret123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(onSession).toHaveBeenCalledTimes(1);
    });

    render(
      <MemoryRouter>
        <AdminDashboard session={null} />
      </MemoryRouter>
    );
    expect(screen.getByText("Admin access required.")).toBeInTheDocument();
  });
});
