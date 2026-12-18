import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">CampusJobs</div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;