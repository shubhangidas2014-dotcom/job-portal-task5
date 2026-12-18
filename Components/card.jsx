import { Link } from "react-router-dom";

function Card({ id, title, company, location, type }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="company">{company}</p>
      <p className="meta">{location} • {type}</p>
      <Link to={`/jobs/${id}`} className="btn-link">View Details</Link>
    </div>
  );
}

export default Card;