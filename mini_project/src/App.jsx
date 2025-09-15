import Nav from "./Nav"
import Home from "./Home"
import Services from "./Services"
import Contact from "./Contact"
import Gallary from "./Gallary"
import About from "./About"
 import Footer from "./Footer"
import { BrowserRouter as Router,Routes,Route} from "react-router-dom"
function App() {
 
  let arr=["./myimages/inverted-dice-1.png","./myimages/inverted-dice-2.png","./myimages/inverted-dice-3.png","./myimages/inverted-dice-4.png","./myimages/inverted-dice-5.png"]
  return (
    <>
     <Router>
     <Nav/>
     <Routes>
      <Route path="/" element={<Home name="saurabh"/>}></Route>
      <Route path="/services" element={<Services/>}></Route>
       <Route path="/contact" element={<Contact/>}></Route>
      <Route path="/gallary" element={<Gallary/>}></Route>
      <Route path="/about" element={<About data={arr}/>}></Route>



      
      
     </Routes>
       <Footer/> 
     </Router>
    
    </>
  )
}

export default App
