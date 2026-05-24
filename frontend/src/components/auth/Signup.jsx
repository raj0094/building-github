import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../authContext";

import "./auth.css";

import logo from "../../assets/github-mark-white.svg";
import { Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setCurrentUser } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.post("https://building-github.onrender.com/signup", {
        email: email,
        password: password,
        username: username,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);
      setLoading(false);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert("Signup Failed!");
      setLoading(false);
    }
  };

 return (
  <div className="signup-wrapper">
    <div className="signup-card">

      <div className="signup-logo-ring">
        {/* Replace with your actual logo */}
        <img className="logo-login" src={logo} alt="Logo" />
      </div>

      <h1 className="signup-title">Create your account</h1>
      <p className="signup-subtitle">Join thousands of users today</p>

      <div className="signup-field">
        <label htmlFor="Username">Username</label>
        <div className="signup-input-wrap">
          <span className="signup-icon">@</span>
          <input
            autoComplete="off"
            name="Username"
            id="Username"
            type="text"
            placeholder="your_username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
      </div>

      <div className="signup-field">
        <label htmlFor="Email">Email address</label>
        <div className="signup-input-wrap">
          <span className="signup-icon">✉</span>
          <input
            autoComplete="off"
            name="Email"
            id="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="signup-field">
        <label htmlFor="Password">Password</label>
        <div className="signup-input-wrap">
          <span className="signup-icon">🔒</span>
          <input
            autoComplete="off"
            name="Password"
            id="Password"
            type="password"
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <button
        className="signup-btn"
        disabled={loading}
        onClick={handleSignup}
      >
        {loading ? "Loading..." : "Sign up"}
      </button>

      <p className="signup-footer">
        Already have an account? <Link to="/auth">Log in</Link>
      </p>

    </div>
  </div>
);
};

export default Signup;