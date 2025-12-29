// import React from "react";
// import "./Overview.css";

// export default function Overview() {
//   return (
//     <div className="overview-container">

//       <div className="section-card">
//         <h3>Health Status</h3>
//         <p>Battery Health, Active/Inactive Tags</p>
//       </div>

//       <div className="section-card">
//         <h3>Warnings</h3>
//         <p>No active warnings</p>
//       </div>

//       <div className="section-card">
//         <h3>Store Location</h3>
//         <p>Warehouse A • Zone 3</p>
//       </div>

//       <div className="section-card">
//         <h3>Recent Updates</h3>
//         <p>Updated tags with zones & times info</p>
//       </div>

//       <div className="section-card">
//         <h3>Pending Actions</h3>
//         <p>Action items pending...</p>
//       </div>

//       <div className="section-card">
//         <h3>Update Queue</h3>
//         <p>Queued updates waiting...</p>
//       </div>

//     </div>
//   );
// }

import HealthStatus from './HealthStatus'
import Navbar from './Navbar'   
import PendingActions from './PendingActions'
import QueueUpdates from './QueueUpadtes'
import RecentUpdates from './RecentUpdates'
import StoreLocations from './StoreLocations'
import TagCard from './TagCard'
import Warnings from './Warnings'

function Overview() {
  return (
    <div>  
            
        <Navbar/>
        <TagCard/>
        <HealthStatus/>
        <Warnings/>
        <StoreLocations/>
        <RecentUpdates/>
        <PendingActions/>
        <QueueUpdates/>
    </div>
  )
}

export default Overview