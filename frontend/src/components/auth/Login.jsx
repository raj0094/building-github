import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../../authContext";
import { useNavigate, Link } from "react-router-dom";

import "./auth.css";

import logo from "../../assets/github-mark-white.svg";

const Login = () => {
//   useEffect(() => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userId");
//     setCurrentUser(null);
//   });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.post("https://building-github.onrender.com/login", {
        email: email,
        password: password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);
      setLoading(false);

      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert("Login Failed!");
      setLoading(false);
    }
  };

 return (
  <div className="signup-wrapper">
    <div className="signup-card">

      <div className="signup-logo-ring">
        <img className="logo-login" src={logo} alt="Logo" />
      </div>

      <h1 className="signup-title">Welcome back</h1>
      <p className="signup-subtitle">Sign in to continue to your account</p>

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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Link to="/forgot-password" className="forgot-link">Forgot password?</Link>
      </div>

      <button
        className="signup-btn"
        disabled={loading}
        onClick={handleLogin}
      >
        {loading ? "Loading..." : " Login"}
      </button>

      <p className="signup-footer">
        New to github? <Link to="/signup">Create an account</Link>
      </p>

    </div>
  </div>
);
};

export default Login;