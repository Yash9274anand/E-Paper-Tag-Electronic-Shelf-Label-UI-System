export default function Warnings() {
  return (
    <section className="warning-section">
      <h2 className="warning-title">Warnings</h2>

      <div className="warning-list">

        <div className="warning-item low">
          <span className="warning-badge">Low Battery</span>
          <p className="warning-desc">
            5 tags are running on low battery and require replacement.
          </p>
        </div>

        <div className="warning-item inactive">
          <span className="warning-badge">Inactive Tags</span>
          <p className="warning-desc">
            8 tags have not reported data for last 24 hours.
          </p>
        </div>

        <div className="warning-item danger">
          <span className="warning-badge">Critical Health</span>
          <p className="warning-desc">
            3 tags are in critical state (no heartbeat for 48+ hours).
          </p>
        </div>

        <div className="warning-item missing">
          <span className="warning-badge">Missing</span>
          <p className="warning-desc">
            2 tags are unreachable or removed from location.
          </p>
        </div>
      </div>
    </section>
  );
}
