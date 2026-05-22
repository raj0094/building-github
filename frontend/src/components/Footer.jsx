import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <i className="ti ti-brand-github" /> GitHub Clone
        </div>
        <div className="footer-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Security</a>
          <a href="#">Docs</a>
        </div>
        <p className="footer-copy">© 2026 GitHub Clone,Rajkishor.</p>
      </div>
    </footer>
  );
};

export default Footer;
