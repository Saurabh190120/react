import { useState } from 'react'
import Page1 from './component/Page1'
import Page2 from './component/page2'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Dashboard from './component/Dashboard'
import Nav from './component/Nav'
import SuperDashboard from './component/SuperDashboard'
import First from './component/First'
import Fake from './component/Fake'
import Updatedetail from './component/Updatedetail'
function App() {
  // const[intital, updateinitial]=useState(0);
  return (
    <>
    
     <Router>
      {/* <First/> */}
      {/* <Fake/> */}
      <Nav/>
      <Routes>
        <Route path='/nav'element={<Nav/>}/>
        <Route path="/page1" element={<Page1/>} />
       <Route path='/dashboard' element={<Dashboard/>}/>
       <Route path='/page2' element={<Page2/>}/>
       <Route path='/super' element={<SuperDashboard/>}/>
       <Route path='/fake' element={<Fake/>}/>
       {/* <Route path='/update' element={<Updatedetail/>}/> */}
      </Routes>
      



     </Router>
     

    </>
  )
}

export default App
