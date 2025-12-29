export default function PendingActions() {
  return (
    <section className="pending-section">
      <h2 className="pending-title">Pending Actions</h2>

      <div className="pending-list">

        <div className="pending-item high">
          <div className="pending-info">
            <h3 className="pending-task">Replace low battery tags</h3>
            <p className="pending-zone">Zone A</p>
            <span className="pending-time">Pending for 3 hours</span>
          </div>
          <span className="priority-badge high">High</span>
        </div>

        <div className="pending-item medium">
          <div className="pending-info">
            <h3 className="pending-task">Sync inactive tags</h3>
            <p className="pending-zone">Zone C</p>
            <span className="pending-time">Pending for 8 hours</span>
          </div>
          <span className="priority-badge medium">Medium</span>
        </div>

        <div className="pending-item low">
          <div className="pending-info">
            <h3 className="pending-task">Verify tag location</h3>
            <p className="pending-zone">Zone D</p>
            <span className="pending-time">Pending for 1 day</span>
          </div>
          <span className="priority-badge low">Low</span>
        </div>

      </div>
    </section>
  );
}
