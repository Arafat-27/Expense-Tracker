import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaCalculator, FaDollarSign, FaBalanceScale } from "react-icons/fa";
import logo from "../my_logo.png";
import "./Auth.css";

export default function Login(): JSX.Element {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    try {
      const res = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });

      if (!res.ok) {
        setError("Invalid email or password.");
        return;
      }

      const data = await res.json();

      localStorage.setItem("access_token", data.access_token);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Server error — is backend running?");
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <img src={logo} alt="Expense Tracker logo" className="app-logo" />

        <div className="icon-row">
          <FaCalculator className="hero-icon" />
          <FaDollarSign className="hero-icon" />
          <FaBalanceScale className="hero-icon" />
        </div>

        <h1 className="auth-title">Know your numbers</h1>
        <p className="auth-tagline">
          Build better money habits
        </p>

        <input
          className="auth-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="auth-error">{error}</p>}

        <button className="btn primary" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-footer">
          New here? <Link to="/register">Create account</Link>
        </p>

      </div>
    </div>
  );
}