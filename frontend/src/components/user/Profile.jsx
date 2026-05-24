import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UnderlineNav } from "@primer/react";
import { BookIcon } from "@primer/octicons-react";
import axios from "axios";
import "./profile.css";



import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "" });
  const [userRepos, setUserRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setCurrentUser } = useAuth();

  const normalizeUserId = (raw) => {
    if (!raw) return null;
    if (/^[a-fA-F0-9]{24}$/.test(raw)) return raw;
    const objIdMatch = raw.match(/ObjectId\(['\"]?([a-fA-F0-9]{24})['\"]?\)/);
    if (objIdMatch) return objIdMatch[1];
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.$oid) return parsed.$oid;
      if (typeof parsed === 'string' && /^[a-fA-F0-9]{24}$/.test(parsed)) return parsed;
    } catch (e) {}
    const hex = raw.match(/([a-fA-F0-9]{24})/);
    return hex ? hex[1] : null;
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      const rawUserId = localStorage.getItem("userId");
      const userId = normalizeUserId(rawUserId);

      if (userId) {
        try {
          const userResponse = await axios.get(`https://building-github.onrender.com/userProfile/${userId}`);
          const userData = userResponse?.data?.username ? userResponse.data : (userResponse?.data?.user || userResponse?.data?.value || userResponse?.data || {});
          console.debug("Profile: userResponse", userResponse.data);
          setUserDetails(userData);

          // Fetch user repositories
          const repoResponse = await axios.get(`https://building-github.onrender.com/repo/user/${userId}`);
          console.debug("Profile: repoResponse", repoResponse.data);
          const reposPayload = repoResponse?.data?.repositories ?? repoResponse?.data ?? [];
          const repos = Array.isArray(reposPayload) ? reposPayload : (Array.isArray(reposPayload.repositories) ? reposPayload.repositories : []);
          setUserRepos(repos);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchUserDetails();
  }, []);

  const getCurrentUserId = () => normalizeUserId(localStorage.getItem('userId'));

  const handleDeleteRepo = async (repoId) => {
    if (!confirm('Delete this repository?')) return;
    try {
      await axios.delete(`https://building-github.onrender.com/repo/delete/${repoId}`);
      setUserRepos((prev) => prev.filter(r => String(r._id) !== String(repoId)));
    } catch (err) {
      console.error('Error deleting repo', err);
      alert('Failed to delete repository');
    }
  };

  const handleToggleStar = async (repoId) => {
    const userId = getCurrentUserId();
    if (!userId) return;
    try {
      const resp = await axios.post(`https://building-github.onrender.com/repo/${repoId}/star`, { userId });
      // update local userDetails.starRepos
      const newStars = resp.data.starRepos || [];
      setUserDetails((u) => ({ ...u, starRepos: newStars }));
    } catch (err) {
      console.error('Error toggling star', err);
      alert('Failed to toggle star');
    }
  };

  return (
    <>
      
     <UnderlineNav
  aria-label="Repository"
  sx={{
    backgroundColor: "#1A1836",
    borderBottom: "1px solid #30363d",
    paddingLeft: "16px",
  }}
>
  <UnderlineNav.Item
    aria-current="page"
    icon={BookIcon}
  >
    Overview
  </UnderlineNav.Item>

  <UnderlineNav.Item
    onClick={() => navigate("/repo")}
  >
    Starred Repositories
  </UnderlineNav.Item>
</UnderlineNav>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);

          window.location.href = "/auth";
        }}
        style={{ position: "fixed", bottom: "50px", right: "50px" }}
        id="logout"
      >
        Logout
      </button>

      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <div className="profile-image"></div>

          <div className="name">
            <h3>{userDetails.username}</h3>
          </div>

          <button className="follow-btn">Follow</button>

          <div className="follower">
            <p> 0 Follower</p>
            <p> 0 Following</p>
          </div>
        </div>

        <div className="heat-map-section">
          <HeatMapProfile />
        </div>

        <div className="repositories-section">
          <div className="repos-header">
            <h2>Repositories</h2>
            <button 
              className="create-repo-btn"
              onClick={() => navigate("repo/create")}
            >
              <i className="ti ti-plus" /> New
            </button>
          </div>

          {loading ? (
            <p className="loading-text">Loading repositories...</p>
          ) : userRepos.length > 0 ? (
            <div className="repos-list">
              {userRepos.map((repo) => (
                <div key={repo._id} className="repo-item">
                  <div className="repo-item-header">
                    <h3 className="repo-item-name">
                      <i className="ti ti-book" /> {repo.name}
                    </h3>
                    <span className={`visibility-badge ${repo.visibility ? "private" : "public"}`}>
                      {repo.visibility ? "Private" : "Public"}
                    </span>
                  </div>
                  {repo.description && (
                    <p className="repo-item-desc">{repo.description}</p>
                  )}
                  <div className="repo-item-meta">
                    <span>Created: {new Date(repo._id).toLocaleDateString()}</span>
                    <div className="repo-actions">
                      <button
                        className="btn-action btn-star"
                        onClick={() => handleToggleStar(repo._id)}
                      >
                        {userDetails.starRepos && userDetails.starRepos.find(s => String(s) === String(repo._id)) ? '★ Starred' : '☆ Star'}
                      </button>

                      <button
                        className="btn-action btn-delete"
                        onClick={() => handleDeleteRepo(repo._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-repos">
              <i className="ti ti-books" />
              <p>No repositories yet</p>
              <button 
                className="create-repo-link"
                onClick={() => navigate("repo/create")}
              >
                Create your first repository
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;