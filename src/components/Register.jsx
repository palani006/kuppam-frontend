import React, { useState } from "react";
import axios from "axios";
import "./reg.css";

const API_BASE = import.meta.env.VITE_API_URL;

function Register({ onSwitchToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setloading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setloading(true);

    try {
      await axios.post(`${API_BASE}/auth/register`, {
        username,
        password,
      });
      setSuccess("Account is created! redirecting to login....");
      // ✅ Using the correct prop function here
      setTimeout(() => onSwitchToLogin(), 1500);
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="login-card">
      <h2>welcome to student portal</h2>
      <h2>Register</h2>
      {success && <p style={{ color: "green" }}>{success}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label>Password: </label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading || !username || !password}>
          {loading ? "Creating account....." : "Create Account"}
        </button>
      </form>
      <p>Already have an account?</p>
      {/* ✅ Fixed the function name here */}
      <button className="link-btn" onClick={onSwitchToLogin}>
        Login here
      </button>
    </div>
  );
}

export default Register;
