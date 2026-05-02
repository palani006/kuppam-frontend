import React, { useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL;

function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        username,
        password,
      });

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
      }

      onLoginSuccess(response.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.detail || "Login Failed");
      } else {
        setError("Cannot reach the server. Is FastAPI running on port 8000?");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">
      <h2>Login</h2>
      {error && (
        <p className="error-message" style={{ color: "red" }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="login-form">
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
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          className="login-btn"
          type="submit"
          disabled={loading || !username || !password}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
      <div className="footer-text">
        <p>
          No Account?{" "}
          <button
            className="link-btn"
            type="button"
            onClick={onSwitchToRegister}
          >
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
