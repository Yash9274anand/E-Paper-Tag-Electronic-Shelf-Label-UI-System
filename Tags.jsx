import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// ---------------- NAVBAR ---------------- //
function Navbar() {
  return (
    <header className="navbar navbar-dark bg-dark mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Brand + Menu */}
        <div className="d-flex align-items-center">
          <span className="navbar-brand mb-0 h1">
            Technofenatics Solutions LLP
          </span>

          <ul className="navbar-nav flex-row gap-3 ms-4">
            <li className="nav-item"><a className="nav-link" href="overview">Overview</a></li>
            <li className="nav-item"><a className="nav-link" href="store">Store view</a></li>
            <li className="nav-item"><a className="nav-link" href="design">Design studio</a></li>
            <li className="nav-item"><a className="nav-link active" href="#">Tags Management</a></li>
            <li className="nav-item"><a className="nav-link" href="schedular">Scheduler</a></li>
            <li className="nav-item"><a className="nav-link" href="monitor">Monitor</a></li>
            <li className="nav-item"><a className="nav-link" href="history">History</a></li>
          </ul>
        </div>

        {/* Right buttons */}
        <div className="d-flex gap-2">
          <button className="btn btn-primary">Notifications</button>
          <button className="btn btn-primary">Account</button>
          <button className="btn btn-primary">Support</button>
        </div>
      </div>
    </header>
  );
}



// ---------------- MAIN TAGS MANAGEMENT PAGE ---------------- //
export default function Tags() {

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [newTag, setNewTag] = useState("");

  const [template, setTemplate] = useState("");
  const [xlsMeta, setXlsMeta] = useState("");

  const [showProgress, setShowProgress] = useState(false);

  // Dummy lists
  const tagList = ["TAG-001", "TAG-002", "TAG-003", "TAG-004", "TAG-005"];
  const zoneList = ["Zone A", "Zone B", "Zone C", "Zone D"];
  const templateList = ["Template 1", "Template 2", "Template 3"];

  const filteredTags = tagList.filter((tag) =>
    tag.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add new tag to zone
  const handleAddTag = () => {
    if (!newTag || !selectedZone) return alert("Select zone and enter tag!");
    alert(`Tag ${newTag} added to ${selectedZone}`);
    setNewTag("");
  };

  // Show side popup for update progress
  const handleUpdate = () => {
    setShowProgress(true);
    setTimeout(() => {
      alert("Update complete!");
      setShowProgress(false);
    }, 3000);
  };


  return (
    <div>
      <Navbar />

      <div className="container p-4">
        <h3 className="fw-bold mb-4">Tags Management</h3>


        {/* ---------- SEARCH TAGS ---------- */}
        <label className="form-label fw-semibold">Search Tags</label>
        <input
          className="form-control mb-3"
          placeholder="Search tag ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="row">

          {/* ---------- TAG DROPDOWN ---------- */}
          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">Select Tag ID</label>
            <select
              className="form-select"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
            >
              <option value="">-- Choose Tag --</option>
              {filteredTags.map((tag, index) => (
                <option key={index} value={tag}>{tag}</option>
              ))}
            </select>

            {/* View Tag Info */}
            {selectedTag && (
              <div className="mt-3 p-3 border rounded bg-light">
                <h6 className="fw-bold">Tag Info</h6>
                <p>ID: {selectedTag}</p>
                <p>Status: Active</p>
                <p>Battery: Good</p>
              </div>
            )}
          </div>


          {/* ---------- ZONE DROPDOWN ---------- */}
          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">Select Zone</label>
            <select
              className="form-select"
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
            >
              <option value="">-- Choose Zone --</option>
              {zoneList.map((zone, index) => (
                <option key={index} value={zone}>{zone}</option>
              ))}
            </select>

            {/* Add tag to zone */}
            <div className="mt-3">
              <label className="form-label fw-semibold">Enter New Tag to Add</label>
              <input
                className="form-control"
                placeholder="Enter tag ID"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
              />
              <button className="btn btn-success w-100 mt-2" onClick={handleAddTag}>
                Add Tag to Zone
              </button>
            </div>
          </div>
        </div>


        {/* ---------- TEMPLATE + XLS SECTION ---------- */}
        <div className="card p-3 shadow-sm mt-3">

          <h5 className="fw-bold mb-3">Templates & XLS Management</h5>

          {/* Select Template */}
          <label className="form-label fw-semibold">Select Template</label>
          <select
            className="form-select mb-3"
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
          >
            <option value="">-- Select Template --</option>
            {templateList.map((temp, index) => (
              <option key={index} value={temp}>{temp}</option>
            ))}
          </select>

          {/* Metadata for XLS */}
          <label className="form-label fw-semibold">Set XLS Metadata</label>
          <input
            className="form-control mb-3"
            placeholder="Enter metadata (e.g. price, barcode)"
            value={xlsMeta}
            onChange={(e) => setXlsMeta(e.target.value)}
          />

          {/* Update or Schedule */}
          <div className="d-flex gap-3">
            <button className="btn btn-primary flex-fill" onClick={handleUpdate}>
              Update Now
            </button>
            <button className="btn btn-secondary flex-fill">
              Schedule Update
            </button>
          </div>
        </div>
      </div>


      {/* ---------- SIDE POPUP PROGRESS ---------- */}
      {showProgress && (
        <div
          style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: "300px",
            height: "100vh",
            background: "#fff",
            borderLeft: "2px solid #ccc",
            padding: "20px",
            boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
            zIndex: 999,
          }}
        >
          <h5 className="fw-bold">Update in Progress...</h5>
          <p>Please wait while templates/tags are being updated.</p>
          <div className="progress">
            <div
              className="progress-bar progress-bar-striped progress-bar-animated"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      )}

    </div>
  );
}
