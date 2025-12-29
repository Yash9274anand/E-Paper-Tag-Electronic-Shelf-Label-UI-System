import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// ---------------- NAVBAR ---------------- //
function Navbar() {
  return (
    <header className="navbar navbar-dark bg-dark mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        <div className="d-flex align-items-center">
          <span className="navbar-brand mb-0 h1">Technofenatics Solutions LLP</span>

          <ul className="navbar-nav flex-row gap-3 ms-4">
            <li className="nav-item"><a className="nav-link" href="overview">Overview</a></li>
            <li className="nav-item"><a className="nav-link" href="store">Store view</a></li>
            <li className="nav-item"><a className="nav-link" href="design">Design studio</a></li>
            <li className="nav-item"><a className="nav-link" href="tags">Tags Management</a></li>
            <li className="nav-item"><a className="nav-link active" href="schedular">Scheduler</a></li>
            <li className="nav-item"><a className="nav-link" href="monitoring">Monitor</a></li>
            <li className="nav-item"><a className="nav-link" href="history">History</a></li>
          </ul>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-primary">Notifications</button>
          <button className="btn btn-primary">Account</button>
          <button className="btn btn-primary">Support</button>
        </div>
      </div>
    </header>
  );
}



// ---------------- MAIN SCHEDULER PAGE ---------------- //
export default function Schedular() {

  const [showModal, setShowModal] = useState(false);

  // scheduling state
  const [selectedDesign, setSelectedDesign] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [metadata, setMetadata] = useState("");
  const [repeatType, setRepeatType] = useState("");

  const [events, setEvents] = useState([]);

  // dummy lists
  const designList = ["Design 1", "Design 2", "Design 3"];
  const zoneList = ["Zone A", "Zone B", "Zone C", "Zone D"];
  const tagList = ["TAG-001", "TAG-002", "TAG-003"];

  // add new schedule
  const handleAddEvent = () => {
    if (!selectedDesign || !scheduleTime)
      return alert("Please select design and time!");

    const newEvent = {
      design: selectedDesign,
      zone: selectedZone,
      tag: selectedTag,
      time: scheduleTime,
      metadata,
      repeat: repeatType,
    };

    setEvents([...events, newEvent]);
    setShowModal(false);

    // reset
    setSelectedDesign("");
    setSelectedZone("");
    setSelectedTag("");
    setScheduleTime("");
    setMetadata("");
    setRepeatType("");
  };

  // simple calendar grid for monthly view
  const days = Array.from({ length: 30 }, (_, i) => i + 1);



  return (
    <div>
      <Navbar />

      <div className="container">

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold">Scheduler</h3>
          <button className="btn btn-success" onClick={() => setShowModal(true)}>
            + Add Event
          </button>
        </div>

        {/* -------------- CALENDAR VIEW -------------- */}
        <div className="card p-3 mb-4 shadow-sm">
          <h5 className="fw-bold mb-3">Calendar View (Monthly)</h5>
          <div className="row text-center">
            {days.map((day) => (
              <div
                key={day}
                className="col-2 border p-3"
                style={{ minHeight: "80px" }}
              >
                <strong>{day}</strong>
              </div>
            ))}
          </div>
        </div>


        {/* -------------- UPCOMING SCHEDULE LIST -------------- */}
        <div className="card p-3 shadow-sm mb-5">
          <h5 className="fw-bold mb-3">Upcoming Schedule</h5>

          {events.length === 0 && <p>No scheduled events.</p>}

          {events.map((ev, index) => (
            <div key={index} className="border rounded p-3 mb-2 bg-light">
              <h6 className="fw-bold">{ev.design}</h6>
              <p className="mb-1"><strong>Time:</strong> {ev.time}</p>
              <p className="mb-1"><strong>Zone:</strong> {ev.zone || "Not selected"}</p>
              <p className="mb-1"><strong>Tag:</strong> {ev.tag || "Not selected"}</p>
              <p className="mb-1"><strong>Metadata:</strong> {ev.metadata || "None"}</p>
              <p className="mb-1"><strong>Repeat:</strong> {ev.repeat || "No repeat"}</p>
            </div>
          ))}
        </div>
      </div>




      {/* ---------------- ADD EVENT MODAL ---------------- */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">Add Schedule Event</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <div className="modal-body">

                {/* Select Design */}
                <label className="form-label fw-semibold">Select Design</label>
                <select
                  className="form-select mb-3"
                  value={selectedDesign}
                  onChange={(e) => setSelectedDesign(e.target.value)}
                >
                  <option value="">-- Select Design --</option>
                  {designList.map((d, i) => (
                    <option key={i} value={d}>{d}</option>
                  ))}
                </select>

                {/* Select Zone */}
                <label className="form-label fw-semibold">Select Zone</label>
                <select
                  className="form-select mb-3"
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                >
                  <option value="">-- Select Zone --</option>
                  {zoneList.map((z, i) => (
                    <option key={i} value={z}>{z}</option>
                  ))}
                </select>
                {/* Select Tag */}
                <label className="form-label fw-semibold">Select Tag</label>
                <select
                  className="form-select mb-3"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                >
                  <option value="">-- Select Tag --</option>
                  {tagList.map((t, i) => (
                    <option key={i} value={t}>{t}</option>
                  ))}
                </select>

                {/* Time */}
                <label className="form-label fw-semibold">Schedule Time</label>
                <input
                  type="datetime-local"
                  className="form-control mb-3"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                />

                {/* Metadata */}
                <label className="form-label fw-semibold">Metadata</label>
                <input
                  className="form-control mb-3"
                  placeholder="Enter metadata"
                  value={metadata}
                  onChange={(e) => setMetadata(e.target.value)}
                />

                {/* Repeat */}
                <label className="form-label fw-semibold">Repeat</label>
                <select
                  className="form-select mb-3"
                  value={repeatType}
                  onChange={(e) => setRepeatType(e.target.value)}
                >
                  <option value="">No repeat</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="On Event">On Event</option>
                </select>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleAddEvent}>
                  Add Event
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
