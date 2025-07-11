import './App.css'
import NavBar from "./components/NavBar"
import { BrowserRouter,Routes, Route} from "react-router-dom"
import Contact from "./components/Contact"
import About from "./components/About"
import Video from "./components/Video"
import Photos from "./components/Photos"
function App() {

  return (
    <>
      <BrowserRouter>
      <NavBar/>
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
