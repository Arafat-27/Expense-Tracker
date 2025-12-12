import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile(): JSX.Element {
  const navigate = useNavigate();

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="logo">💸 Expense</h2>

        <nav>
          <button className="nav-btn" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button className="nav-btn active">Profile</button>
        </nav>

        <button
          className="theme-btn"
          onClick={() => document.body.classList.toggle("light")}
        >
          🌙 / ☀️ Theme
        </button>
      </aside>

      <main className="content">
        <h2>Account Settings</h2>
        <div className="card">
          <p><strong>Email:</strong> try@gmail.com</p>
          <p><strong>Password:</strong> ********</p>
        </div>
      </main>
    </div>
  );
}
export default Profile;