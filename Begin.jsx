
import HealthStatus from './HealthStatus'
import Navbar from './Navbar'   
import PendingActions from './PendingActions'
import QueueUpdates from './QueueUpadtes'
import RecentUpdates from './RecentUpdates'
import StoreLocations from './StoreLocations'
import TagCard from './TagCard'
import Warnings from './Warnings'

function Begin() {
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

export default Begin