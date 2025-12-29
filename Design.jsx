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
              <a className="nav-link" href="history">History</a>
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


// ---------------- DESIGN STUDIO PAGE ---------------- //
 function Design() {
  return (
    <div className="container-fluid p-0" style={{ minHeight: "100vh" }}>

      {/* ADDING NAVBAR HERE */}
      <Navbar />

      <div className="p-3">
        

        {/* ---------- PAGE TITLE ---------- */}
        {/* <h3 className="fw-bold mb-4">Design Studio</h3> */}

        <div className="row">

          {/* LEFT SIDEBAR */}
          <div className="col-md-2 border-end">

            {/* Logo */}
            {/* <div className="mb-4">
              <h6 className="fw-semibold">Logo</h6>
            </div> */}

            {/* Template Gallery */}
            <h6 className="fw-semibold">Template Gallery</h6>

            {/* Search */}
             <div className="input-group mb-3">
              <input className="form-control" placeholder="Search template" />
              <button className="btn btn-outline-secondary">🔍</button>
            </div> 

            {/* Template Thumbnails */}
            <div className="d-grid gap-2">
              <div className="border rounded bg-light" style={{ height: "60px" }}></div>
              <div className="border rounded bg-light" style={{ height: "60px" }}></div>
              <div className="border rounded bg-light" style={{ height: "60px" }}></div>
              <div className="border rounded bg-light" style={{ height: "60px" }}></div>
            </div>

            {/* Blank Template */}
            <div className="mt-3">
              <div className="border rounded bg-light d-flex align-items-center justify-content-center"
                style={{ height: "60px" }}>
                Blank
              </div>
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="col-md-8">

            {/* Tabs */}
            {/* <div className="d-flex gap-2 mb-3 flex-wrap">
              {["TA", "TB", "TC", "TD", "TE", "TF", "TG", "TH"].map((x, i) => (
                <button key={i} className="btn btn-outline-dark btn-sm">{x}</button>
              ))}
            </div> */}

            {/* Editor Box */}
            <div className="border rounded bg-white shadow-sm" style={{ height: "70vh", padding: "20px" }}>
              <h5 className="text-center text-secondary">Editor</h5>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
           <div className="col-md-2 border-start">
            <h6 className="fw-semibold mb-3">Tools</h6>

            <div className="border rounded bg-light p-3 mb-3 text-center" style={{ cursor: "pointer" }}>
              Design Support
            </div>

            <div className="border rounded bg-light p-3 text-center" style={{ cursor: "pointer" }}>
              Upload to selected tags
            </div>
          </div> 

        </div>

        {/* FOOTER NOTE */}
        <div className="alert alert-warning mt-4">
                 </div>

      </div>
    </div>
  );
}
export default Design