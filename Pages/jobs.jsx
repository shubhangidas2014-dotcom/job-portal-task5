import { useEffect, useState } from "react";
import Card from "../components/Card";

const SAMPLE_COMPANIES = ["Northstar Labs", "BrightPath Digital", "Harbor Cloud", "Kora Studio"];
const JOB_TYPES = ["Full-Time", "Internship", "Remote", "Hybrid"];

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadJobs() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8");
      if (!response.ok) {
        throw new Error("Could not load job listings.");
      }
      const data = await response.json();
      const formatted = data.map((item, index) => ({
        id: item.id,
        title: item.title.slice(0, 42),
        company: SAMPLE_COMPANIES[index % SAMPLE_COMPANIES.length],
        location: index % 2 === 0 ? "Kolkata / Remote" : "Bengaluru",
        type: JOB_TYPES[index % JOB_TYPES.length]
      }));
      setJobs(formatted);
    } catch (err) {
      setError(err.message || "Failed to fetch jobs.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page">
      <h1>Open Jobs</h1>
      <input
        type="text"
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by role or company..."
      />

      {loading && <p className="status-msg">Loading jobs...</p>}

      {error && (
        <div className="error-box">
          <p>{error}</p>
          <button type="button" onClick={loadJobs}>Try Again</button>
        </div>
      )}

      {!loading && !error && (
        <div className="card-grid">
          {filteredJobs.map((job) => (
            <Card
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              type={job.type}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Jobs;