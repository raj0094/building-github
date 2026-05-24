import React, { useState, useEffect } from "react";
import "./dashboard.css";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `https://building-github.onrender.com/repo/user/${userId}`
        );
        const data = await response.json();
        setRepositories(data.repositories || []);
      } catch (err) {
        console.error("Error while fetching repositories: ", err);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await fetch(`https://building-github.onrender.com/repo/all`);
        const data = await response.json();
        setSuggestedRepositories(data || []);
        console.log(response.data);
      } catch (err) {
        console.error("Error while fetching repositories: ", err);
      }
    };

    fetchRepositories();
    fetchSuggestedRepositories();
  }, []);

  useEffect(() => {
    if (searchQuery === "") {
      setSearchResults(repositories);
    } else {
      const filteredRepo = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredRepo);
    }
  }, [searchQuery, repositories]);

  return (
    <div className="dash-root">
      <div className="dash-grid">
        <aside className="dash-panel">
          <p className="panel-title">
            <i className="ti ti-star" /> Suggested repos
          </p>
          {suggestedRepositories.map((repo) => (
            <div key={repo._id} className="repo-card">
              <div className="repo-name">
                <i className="ti ti-book" /> {repo.name}
              </div>
              <div className="repo-desc">{repo.description}</div>
            </div>
          ))}
        </aside>

        <main className="dash-panel">
          <h2 className="main-title">Your repositories</h2>
          <div className="search-wrap">
            <i className="ti ti-search" />
            <input
              type="text"
              value={searchQuery}
              placeholder="Search repositories..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {searchResults.map((repo) => (
            <div key={repo._id} className="repo-row">
              <div className="repo-row-icon">
                <i className="ti ti-folder" />
              </div>
              <div>
                <div className="repo-row-name">{repo.name}</div>
                <div className="repo-row-desc">{repo.description}</div>
              </div>
              <span className="repo-row-badge">
                {repo.isPrivate ? "Private" : "Public"}
              </span>
            </div>
          ))}
        </main>

        <aside className="dash-panel">
          <p className="panel-title">
            <i className="ti ti-calendar" /> Upcoming events
          </p>
          <div className="event-item">
            <div className="event-dot" />
            <div>
              <div className="event-name">Tech Conference</div>
              <div className="event-date">Sep 23, 2026</div>
            </div>
          </div>
          <div className="event-item">
            <div className="event-dot" />
            <div>
              <div className="event-name">Developer Meetup</div>
              <div className="event-date">Nov 03, 2026</div>
            </div>
          </div>
          <div className="event-item">
            <div className="event-dot" />
            <div>
              <div className="event-name">React Summit</div>
              <div className="event-date">Dec 05, 2026</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
