import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page home-page">
      <h1>Find Entry-Level Roles &amp; Internships</h1>
      <p>
        Browse curated listings, check role details, and connect with hiring teams in one place.
      </p>
      <Link to="/jobs" className="btn-primary">Browse Open Jobs</Link>
    </section>
  );
}

export default Home;