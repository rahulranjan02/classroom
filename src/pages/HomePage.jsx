import "./HomePage.css";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Classroom</h2>

        <div className="nav-links">
          <Link to="/signup">Sign Up</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Manage Your Classes Smarter 📚</h1>

        <p>
          Create, manage and collaborate with students in one powerful platform.
        </p>

        <button className="primary-btn">Create Classroom</button>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Platform Features</h2>

        <div className="feature-cards">

          <div className="card">
            <h3>Create Classes</h3>
            <p>Easily create and manage classrooms for students.</p>
          </div>

          <div className="card">
            <h3>Assignments</h3>
            <p>Upload assignments and track student submissions.</p>
          </div>

          <div className="card">
            <h3>Announcements</h3>
            <p>Send updates and important messages instantly.</p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default HomePage;
