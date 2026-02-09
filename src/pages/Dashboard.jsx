import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
      navigate("/login");
    } catch (error) {
      alert("Logout failed");
    }
  };

  return (
    <div className="dashboard">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Classroom</h2>

        <nav className="menu">
          <p className="active">Dashboard</p>
          <p>My Classes</p>
          <p>Assignments</p>
          <p>Profile</p>

          {/* ✅ LOGOUT */}
          <p className="logout" onClick={handleLogout}>
            Logout
          </p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main">
        <header className="topbar">
          <h1>Dashboard</h1>
          <p>Welcome back 👋</p>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Create Class</h3>
            <p>Create a new classroom and invite students.</p>
            <button>Create</button>
          </div>

          <div className="card">
            <h3>Join Class</h3>
            <p>Join a classroom using class code.</p>
            <button>Join</button>
          </div>
        </section>

        <section className="classes">
          <h2>Your Classes</h2>

          <div className="class-grid">
            <div className="class-card">
              <h4>Maths 101</h4>
              <p>Teacher: Rahul</p>
            </div>

            <div className="class-card">
              <h4>Computer Science</h4>
              <p>Teacher: Rahul</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
