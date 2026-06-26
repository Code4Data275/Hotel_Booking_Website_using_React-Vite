import Amenities from "./Components/Amenities"
import Gallery from "./Components/Gallery"
import Home from "./Pages/Home"
import Rooms from "./Components/Rooms"
import {Routes, Route, Navigate} from 'react-router-dom' 
import Header from "./Pages/Header"
import Footer from "./Pages/Footer"

function App() {
  return (
    <>
      <Header />
      <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/rooms" element={<Rooms />}/>
          <Route path="/amenities" element={<Amenities />}/>
          <Route path="/gallery" element={<Gallery />}/>
      </Routes>
      <Footer />
    </>
  )
}

export default App
