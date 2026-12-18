import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!response.ok) {
          throw new Error("Job details not found.");
        }
        const data = await response.json();
        setJob(data);
      } catch (err) {
        setError(err.message || "Failed to load job details.");
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [id]);

  return (
    <section className="page">
      <Link to="/jobs" className="back-link">← Back to Jobs</Link>
      {loading && <p className="status-msg">Loading job details...</p>}
      {error && <p className="error-box">{error}</p>}
      {!loading && !error && job && (
        <div className="detail-card">
          <h1>{job.title}</h1>
          <p className="meta">Role ID: #{job.id} • Entry-Level Opening</p>
          <p>{job.body}</p>
          <button type="button" onClick={() => setApplied(true)}>
            {applied ? "Application Submitted" : "Apply Now"}
          </button>
        </div>
      )}
    </section>
  );
}

export default JobDetail;