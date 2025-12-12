import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import { FaUserPlus, FaShieldAlt, FaEnvelope } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const payload = {
      email,
      password,
      preferred_currency: "USD",
    };

    const res = await fetch("http://localhost:8000/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setError("Registration failed — email may already be in use.");
      return;
    }

    navigate("/");
  }

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <div className="icon-row">
          <FaEnvelope className="hero-icon" />
          <FaUserPlus className="hero-icon" />
          <FaShieldAlt className="hero-icon" />
        </div>

        <h1 className="register-title">Create your account</h1>
        <p className="register-subtitle">
          Join today and start tracking your expenses effortlessly.
        </p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleRegister} className="register-form">
          <input
            type="email"
            placeholder="Email"
            className="register-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="register-btn" type="submit">
            Create Account
          </button>
        </form>

        <p className="register-footer">
          Already have an account? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}