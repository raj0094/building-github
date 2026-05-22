import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
 return (
  <nav className="nav-root">
    <Link to="/" className="nav-brand">
      <div className="nav-logo">
        <i className="ti ti-brand-github" />
      </div>
      <span className="nav-title">GitHub</span>
    </Link>

    <div className="nav-links">
      <Link to="create" className="nav-link nav-link-primary">
        <i className="ti ti-plus" /> Create repo
      </Link>
      <Link to="profile" className="nav-link">
        <i className="ti ti-user" /> Profile
      </Link>
    </div>
  </nav>
);
};

export default Navbar;