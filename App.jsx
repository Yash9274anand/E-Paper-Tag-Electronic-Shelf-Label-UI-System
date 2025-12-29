import React from "react";
import "./App.css";
import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import Store from "./Components/Store";
import Overview from "./Components/Overview"; 
import Design from "./Components/Design";
import Tags from "./Components/Tags";
import Monitoring from "./Components/Monitoring"
import Schedular from "./Components/Schedular";
import History from "./Components/History";

 function App() {
  return (
    <div>
      <BrowserRouter>
      {/* <Link to ="/"  >Begin</Link>
      <Link to ="/"  >Store</Link>
      <Link to ="/"  >Design</Link>
      <Link to ="/"  >Tags</Link>
      <Link to ="/"  >Schedular</Link>
      <Link to ="/"  >Monitoring</Link>
      <Link to ="/"  >History</Link> */}
      <Routes>
        <Route path="/overview" element={<Overview/>}/>
        <Route path="/store" element={<Store/>}/>
        <Route path="/design" element={<Design/>}/>
        <Route path ="/tags" element={<Tags/>}/>
        <Route path="/schedular" element={<Schedular/>}/>
<Route path="/monitoring" element={<Monitoring/>}/>
<Route path="/history" element={<History/>}/>
      </Routes>
  {/* <Begin/> */}
       {/* <History/>
 <Monitoring/> 
       <Schedular/>
     <Tags/> 
     <Design/> 
        <Store/>  
           <Overview/> */}
  </BrowserRouter>
    </div>
  )
}
export default App;

