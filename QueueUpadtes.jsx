export default function QueueUpdates() {
  return (
    <section className="queue-section">
      <h2 className="queue-title">Queue of Updates</h2>

      <div className="queue-list">

        <div className="queue-item high">
          <div className="queue-info">
            <h3 className="queue-task">Price Update</h3>
            <p className="queue-zone">Zone A</p>
            <span className="queue-time">Queued 5 minutes ago</span>
          </div>
          <span className="queue-badge high">High</span>
        </div>

        <div className="queue-item medium">
          <div className="queue-info">
            <h3 className="queue-task">Image Sync</h3>
            <p className="queue-zone">Zone D</p>
            <span className="queue-time">Queued 22 minutes ago</span>
          </div>
          <span className="queue-badge medium">Medium</span>
        </div>

        <div className="queue-item low">
          <div className="queue-info">
            <h3 className="queue-task">Content Refresh</h3>
            <p className="queue-zone">Zone C</p>
            <span className="queue-time">Queued 1 hour ago</span>
          </div>
          <span className="queue-badge low">Low</span>
        </div>

      </div>
    </section>
  );
}
