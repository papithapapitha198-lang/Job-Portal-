import React, { useState } from "react";
import "./App.css";

function App() {
  const jobsData = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Chennai",
      role: "Frontend",
      salary: "₹6 LPA",
      description: "React Developer with JavaScript skills."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Infosys",
      location: "Bangalore",
      role: "Backend",
      salary: "₹8 LPA",
      description: "Node.js and Database management."
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "TCS",
      location: "Hyderabad",
      role: "Data",
      salary: "₹7 LPA",
      description: "Analyze business data using Power BI."
    },
    {
      id: 4,
      title: "Python Developer",
      company: "Wipro",
      location: "Pune",
      role: "Backend",
      salary: "₹9 LPA",
      description: "Python, Django and API development."
    }
  ];

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  const filteredJobs = jobsData.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (role === "" || job.role === role) &&
      (location === "" || job.location === location)
  );

  const bookmarkJob = (job) => {
    if (!bookmarks.find((item) => item.id === job.id)) {
      setBookmarks([...bookmarks, job]);
    }
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>JOB PORTAL</h2>

        <ul>
          <li>🏠 Dashboard</li>
          <li>💼 Jobs</li>
          <li>📌 Saved Jobs</li>
          <li>👤 Profile</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">

        <div className="header">
          <h1>IT Placement Job Portal</h1>
        </div>

        <div className="filters">

          <input
            type="text"
            placeholder="Search Job..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setRole(e.target.value)}>
            <option value="">All Roles</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Data">Data</option>
          </select>

          <select onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Pune">Pune</option>
          </select>

        </div>

        <div className="job-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>

              <h3>{job.title}</h3>

              <p>
                <strong>{job.company}</strong>
              </p>

              <p>📍 {job.location}</p>

              <p>💰 {job.salary}</p>

              <p>{job.description}</p>

              <button onClick={() => bookmarkJob(job)}>
                Bookmark
              </button>

            </div>
          ))}
        </div>

        <div className="bookmark-section">
          <h2>Saved Jobs</h2>

          {bookmarks.length === 0 ? (
            <p>No Saved Jobs</p>
          ) : (
            bookmarks.map((job) => (
              <div className="saved-job" key={job.id}>
                {job.title} - {job.company}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;