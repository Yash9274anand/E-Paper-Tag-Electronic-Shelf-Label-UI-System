export default function HealthStatus() {
  return (
    <section className="health-section">
      <h2 className="health-title">Tag Health Status</h2>

      <div className="health-grid">
        <div className="health-card active">
          <div className="health-label">Active Tags</div>
          <div className="health-value">128</div>
          <div className="health-subtext">Communicating properly</div>
        </div>

        <div className="health-card inactive">
          <div className="health-label">Inactive Tags</div>
          <div className="health-value">12</div>
          <div className="health-subtext">No data in last 24 hrs</div>
        </div>

        <div className="health-card battery">
          <div className="health-label">Low Battery Tags</div>
          <div className="health-value">7</div>
          <div className="health-subtext">Need replacement soon</div>
        </div>
      </div>

      <div className="battery-wrapper">
        <div className="battery-header">
          <span>Overall Battery Health</span>
          <span className="battery-percent">82%</span>
        </div>

        <div className="battery-bar">
          <div className="battery-fill" style={{ width: "82%" }}></div>
        </div>

        <p className="battery-note">
          Most tags are in good condition. Monitor low-battery tags.
        </p>
      </div>
    </section>
  );
}
