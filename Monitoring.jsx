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


// ---------------- MAIN MONITORING PAGE ---------------- //
export default function Monitoring() {

  const [zones] = useState(["Zone A", "Zone B", "Zone C"]);
  const [selectedZone, setSelectedZone] = useState("Zone A");

  const [failedUpdates, setFailedUpdates] = useState([
    { id: "TAG-101", zone: "Zone A", reason: "Network failure" },
    { id: "TAG-202", zone: "Zone C", reason: "Battery low" }
  ]);

  const [lowBatteryTags] = useState([
    { id: "TAG-777", battery: 22, lastUpdate: "12 Dec 2025" },
    { id: "TAG-229", battery: 18, lastUpdate: "11 Dec 2025" },
    { id: "TAG-331", battery: 10, lastUpdate: "12 Dec 2025" }
  ]);

  const resendFailed = () => {
    alert("Resending failed updates...");
    setFailedUpdates([]); // assume cleared after resend
  };

  const sendBatteryCheckSignal = () => {
    alert(`Battery health signal sent to ${selectedZone}`);
  };

  return (
    <div>
      <Navbar />  

      <div className="container">

        {/* -------- ALERT SECTION -------- */}
        <div className="alert alert-warning d-flex justify-content-between align-items-center">
          <div>
            <strong>Offline:</strong> 4 tags &nbsp;&nbsp;
            <strong>Failed Updates:</strong> {failedUpdates.length}
          </div>

          <button className="btn btn-sm btn-danger" onClick={resendFailed}>
            Resend Failed Updates
          </button>
        </div>


        {/* -------- ZONE BATTERY HEALTH CHECK -------- */}
        <div className="card mb-4">
          <div className="card-header fw-bold">Battery Health Check</div>
          <div className="card-body">

            <div className="row mb-3">
              <label className="col-sm-3 col-form-label">Select Zone</label>
              <div className="col-sm-4">
                <select
                  className="form-select"
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                >
                  {zones.map((zone, i) => (
                    <option key={i}>{zone}</option>
                  ))}
                </select>
              </div>

              <div className="col-sm-3">
                <button className="btn btn-primary" onClick={sendBatteryCheckSignal}>
                  Send Battery Check Signal
                </button>
              </div>
            </div>

            <p className="text-muted mb-0">
              Last Battery Check: <strong>12 Dec 2025, 04:40 PM</strong>
            </p>

          </div>
        </div>


        {/* -------- LOW BATTERY TABLE -------- */}
        <div className="card mb-4">
          <div className="card-header fw-bold">Tags With Battery Below 25%</div>
          <div className="card-body">

            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  <th>Tag ID</th>
                  <th>Battery %</th>
                  <th>Last Updated</th>
                </tr>
              </thead>

              <tbody>
                {[...lowBatteryTags].sort((a, b) => a.battery - b.battery).map((tag, i) => (
                  <tr key={i}>
                    <td>{tag.id}</td>
                    <td className="text-danger fw-bold">{tag.battery}%</td>
                    <td>{tag.lastUpdate}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </div>


        {/* -------- FAILED UPDATES TABLE -------- */}
        <div className="card mb-4">
          <div className="card-header fw-bold">Failed Update Details</div>
          <div className="card-body">

            {failedUpdates.length === 0 ? (
              <p className="text-success fw-bold">No failed updates 🎉</p>
            ) : (
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Tag ID</th>
                    <th>Zone</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {failedUpdates.map((f, i) => (
                    <tr key={i}>
                      <td>{f.id}</td>
                      <td>{f.zone}</td>
                      <td>{f.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </div>
        </div>


      </div>
    </div>
  );
}
