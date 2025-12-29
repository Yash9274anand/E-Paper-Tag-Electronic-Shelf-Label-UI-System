export default function RecentUpdates() {
  return (
    <section className="updates-section">
      <h2 className="updates-title">Recent Updates</h2>

      <div className="updates-list">

        <div className="update-item">
          <div className="update-zone zone-green">Zone A</div>
          <div className="update-info">
            <p className="update-text">15 tags synced successfully.</p>
            <span className="update-time">Today • 10:32 AM</span>
          </div>
        </div>

        <div className="update-item">
          <div className="update-zone zone-orange">Zone B</div>
          <div className="update-info">
            <p className="update-text">3 low-battery tags detected.</p>
            <span className="update-time">Today • 09:50 AM</span>
          </div>
        </div>

        <div className="update-item">
          <div className="update-zone zone-blue">Zone C</div>
          <div className="update-info">
            <p className="update-text">2 inactive tags resumed communication.</p>
            <span className="update-time">Yesterday • 7:22 PM</span>
          </div>
        </div>

        <div className="update-item">
          <div className="update-zone zone-red">Zone D</div>
          <div className="update-info">
            <p className="update-text">1 tag went inactive for 24 hours.</p>
            <span className="update-time">Yesterday • 4:11 PM</span>
          </div>
        </div>

      </div>
    </section>
  );
}
