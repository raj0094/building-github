import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./create-repo.css";

const CreateRepo = () => {
  const [repoName, setRepoName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleCreateRepo = async (e) => {
    e.preventDefault();
    setError("");

    if (!repoName.trim()) {
      setError("Repository name is required");
      return;
    }

    try {
      setLoading(true);
      const rawUserId = localStorage.getItem("userId");
      const normalizeUserId = (raw) => {
        if (!raw) return null;
        // already plain hex
        if (/^[a-fA-F0-9]{24}$/.test(raw)) return raw;
        // ObjectId("...") or ObjectId('...')
        const objIdMatch = raw.match(/ObjectId\(['\"]?([a-fA-F0-9]{24})['\"]?\)/);
        if (objIdMatch) return objIdMatch[1];
        // JSON like {"$oid":"..."}
        try {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.$oid) return parsed.$oid;
          if (typeof parsed === 'string' && /^[a-fA-F0-9]{24}$/.test(parsed)) return parsed;
        } catch (e) {}
        const hex = raw.match(/([a-fA-F0-9]{24})/);
        return hex ? hex[1] : null;
      };

      const userId = normalizeUserId(rawUserId);

      if (!userId) {
        setError("User not found. Please login again.");
        return;
      }

      const response = await axios.post("https://building-github.onrender.com/repo/create", {
        owner: userId,
        name: repoName,
        description: description,
        visibility: visibility,
        issues: [],
        content: "",
      });

      setLoading(false);
      alert("Repository created successfully!");
      // redirect to profile so the user can immediately see created repo
      navigate("/profile");
    } catch (err) {
      setLoading(false);
      console.error("Error creating repository:", err);
      setError(err.response?.data?.message || "Failed to create repository");
    }
  };

  return (
    <div className="create-repo-wrapper">
      <div className="create-repo-card">
        <h1 className="create-repo-title">Create a new repository</h1>
        <p className="create-repo-subtitle">
          A repository contains all project files, including the revision history.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleCreateRepo}>
          <div className="form-group">
            <label htmlFor="repo-name">Repository name *</label>
            <input
              id="repo-name"
              type="text"
              placeholder="my-awesome-repo"
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
              className="form-input"
            />
            <p className="form-hint">Great repository names are short and memorable.</p>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description (optional)</label>
            <textarea
              id="description"
              placeholder="Add an optional extended description of your repository..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows="5"
            />
          </div>

          <div className="form-group">
            <label>Repository visibility</label>
            <div className="visibility-options">
              <div className="radio-group">
                <input
                  type="radio"
                  id="public"
                  name="visibility"
                  checked={!visibility}
                  onChange={() => setVisibility(false)}
                />
                <label htmlFor="public" className="radio-label">
                  <span className="radio-icon">🌐</span>
                  <div className="radio-text">
                    <strong>Public</strong>
                    <p>Anyone on the internet can see this repository</p>
                  </div>
                </label>
              </div>

              <div className="radio-group">
                <input
                  type="radio"
                  id="private"
                  name="visibility"
                  checked={visibility}
                  onChange={() => setVisibility(true)}
                />
                <label htmlFor="private" className="radio-label">
                  <span className="radio-icon">🔒</span>
                  <div className="radio-text">
                    <strong>Private</strong>
                    <p>Only you can see this repository</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="btn btn-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? "Creating..." : "Create repository"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRepo;
