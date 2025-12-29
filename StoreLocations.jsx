export default function StoreLocations() {
  return (
    <section className="store-section">
      <h2 className="store-title">Store Locations</h2>

      <div className="store-list">

        <div className="store-card">
          <div className="store-info">
            <h3 className="store-name">Store A – Andheri</h3>
            <p className="store-address">Andheri East, Mumbai, Maharashtra</p>
          </div>
          <div className="store-tags">
            <span className="tag active">Active: 120</span>
            <span className="tag inactive">Inactive: 8</span>
            <span className="tag battery">Low Battery: 5</span>
          </div>
          <div className="store-map">
            <button className="map-btn">View on Map</button>
          </div>
        </div>

        <div className="store-card">
          <div className="store-info">
            <h3 className="store-name">Store B – Navi Mumbai</h3>
            <p className="store-address">Vashi, Navi Mumbai</p>
          </div>
          <div className="store-tags">
            <span className="tag active">Active: 97</span>
            <span className="tag inactive">Inactive: 3</span>
            <span className="tag battery">Low Battery: 2</span>
          </div>
          <div className="store-map">
            <button className="map-btn">View on Map</button>
          </div>
        </div>

      </div>
    </section>
  );
}
