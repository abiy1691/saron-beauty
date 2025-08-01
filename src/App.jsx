import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Footer from "./components/Footer"
import Gallery from "./pages/Gallery"

// Import all service components
import Nail from "./services/Nail"
import Massages from "./services/Massages"
import Facial from "./services/Facial"
import Barber from "./services/Barber"
import Hair from "./services/Hair"
import Eyelash from "./services/Eyelash"
import Eyebrows from "./services/Eyebrows"
import Waxing from "./services/Waxing"

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services/nail" element={<Nail />} />
          <Route path="/services/massages" element={<Massages />} />
          <Route path="/services/facial" element={<Facial />} />
          <Route path="/services/barber" element={<Barber />} />
          <Route path="/services/hair" element={<Hair />} />
          <Route path="/services/eyelash" element={<Eyelash />} />
          <Route path="/services/eyebrows" element={<Eyebrows />} />
          <Route path="/services/waxing" element={<Waxing />} />
        </Routes>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  )
}

export default App
