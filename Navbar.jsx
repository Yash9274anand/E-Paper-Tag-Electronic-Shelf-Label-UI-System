import React from "react";

 function Navbar() {
  return (
    <header className="navbar navbar-dark bg-dark mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Left Side – Brand + Menu */}
        <div className="d-flex align-items-center">

          <span className="navbar-brand mb-0 h1">
            Technofenatics Solutions LLP
          </span>

          <ul className="navbar-nav flex-row gap-3 ms-4">
            <li className="nav-item">
              <a className="nav-link active" href="overview">Overview</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="store">Store view</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="design">Design studio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="tags">Tags Management</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="schedular">Schedular</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="monitoring">Monitor</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="history">History</a>
            </li>
          </ul>
        </div>

        {/* Right Side – Buttons */}
        <div className="d-flex gap-2">
          <button className="btn btn-primary">Notifications</button>
          <button className="btn btn-primary">Account </button>
          <button className="btn btn-primary"> Support</button>
        </div>

      </div>
    </header>
  );
}
export default Navbar