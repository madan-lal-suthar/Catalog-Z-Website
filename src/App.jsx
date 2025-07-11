import './App.css'
import NavBar from "./components/NavBar"
import { BrowserRouter,Routes, Route} from "react-router-dom"
import Contact from "./components/Contact"
import About from "./components/About"
import Video from "./components/Video"
import Photos from "./components/Photos"
import PhotoBackground from './components/PhotoBackGround'
function App() {

  return (
    <>
      <BrowserRouter>
      <NavBar/>
      {/* <PhotoBackground/> */}
        <Routes>
          <Route path="/" element= {<Photos/>} />
          <Route path="/video" element= {<Video/>} />
          <Route path="/about" element= {<About/>} />
          <Route path="/contact" element= {<Contact/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
