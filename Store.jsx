import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// ---------------- NAVBAR COMPONENT ---------------- //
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
              <a className="nav-link " href="tags">Tags Management</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="schedular">Schedular</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="monitoring">Monitor</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="History">History</a>
            </li>
          </ul>
        </div>
        {/* Right Side – Buttons */}
        <div className="d-flex gap-2">
          <button className="btn btn-primary">Notifications</button>
          <button className="btn btn-primary">Account</button>
          <button className="btn btn-primary">Support</button>
        </div>

      </div>
    </header>
  );
}

// ---------------- STORE VIEW COMPONENT ---------------- //
 function Store() {
  return (
    <div>

      {/* Navbar Added Here */}
      <Navbar />

      <div className="container-fluid p-4 bg-light" style={{ minHeight: "100vh" }}>

        {/* ------------ TOP NAV --------------- */}
        

        {/* ------------ STORE TABS --------------- */}
        <div className="d-flex gap-2 mb-4">
          <button className="btn btn-primary">NAME A</button>
          <button className="btn btn-outline-primary">NAME B</button>
          <button className="btn btn-outline-secondary">+</button>
        </div>

        {/* ------------ MAIN PANEL --------------- */}
        <div className="card shadow p-4">
          <div className="row g-4">

            {/* -------- LEGEND / TEMPLATES -------- */}
            <div className="col-md-3 border-end">
              <h5 className="fw-semibold mb-3">Templates / Legend</h5>
              <ul className="list-unstyled">
                <li>A — Color (blue)</li>
                <li>B — Color (pink)</li>
                <li>C — Outline</li>
                <li>…</li>
                <li>Inactive — Red box</li>
                <li>Check — Red tick</li>
              </ul>
            </div>

            {/* -------- ZONES + FLOOR MAP -------- */}
            <div className="col-md-9">
              <div className="row mb-4">

                {/* ZONE I */}
                <div className="col-md-4">
                  <h6 className="fw-bold mb-2">Zone I</h6>
                  <div className="p-2 bg-light border rounded d-grid"
                    style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i}
                        className="rounded"
                        style={{ width: "20px", height: "20px", backgroundColor: "#3b82f6" }}
                      />
                    ))}
                  </div>
                </div>

                {/* ZONE J */}
                <div className="col-md-4">
                  <h6 className="fw-bold mb-2">Zone J</h6>
                  <div className="p-2 bg-light border rounded d-grid"
                    style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i}
                        className="rounded"
                        style={{ width: "20px", height: "20px", backgroundColor: "#8b5cf6" }}
                      />
                    ))}
                  </div>
                </div>

                {/* Blank Zone */}
                <div className="col-md-4">
                  <div className="bg-light border rounded" style={{ height: "120px" }}></div>
                </div>
              </div>

              {/* -------- LARGE BOX GRID -------- */}
              <div className="row g-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="col-md-4">
                    <div className="bg-light border rounded" style={{ height: "110px" }}></div>
                  </div>
                ))}
              </div>

              {/* ENTRANCE / EXIT */}
              <div className="d-flex justify-content-between mt-4 px-2">
                <p className="fw-semibold">Entrance</p>
                <p className="fw-semibold">Exit</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Store;
