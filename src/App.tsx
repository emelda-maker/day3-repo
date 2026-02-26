import {Route, Routes, BrowserRouter} from "react-Router-dom"
import Home from "./pages/Home"
import Services from "./pages/Services"
import About from "./pages/About"
function App (){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/services" element={<Services/> }/>
      <Route path="/about" element={<About/>} />
    </Routes>
    </BrowserRouter>
  )
}
export default App