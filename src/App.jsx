
import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import Home from "./pages/Home"
import Cats from "./pages/Cats"
import Dogs from "./pages/Dogs"
import Others from "./pages/Others"
import About from "./pages/About"
import Donations from "./pages/Donations"
import Contact from "./pages/Contact"
import AdoptionPage from "./pages/AdoptionPage"
import "./index.css"

function App() {
  const [darkMode, setDarkMode] = useState(false)

  const toggleTheme = () => {
    setDarkMode(prev => !prev)
  }
useEffect(() => {
  if (darkMode) {
    document.documentElement.setAttribute("data-theme", "dark")
  } else {
    document.documentElement.removeAttribute("data-theme")
  }
}, [darkMode])

  return (
    <Router>
      <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />

      <Routes>
        <Route path="/" element={< Home/>} />
        <Route path="/About" element={< About/>} />
        <Route path="/Dogs" element={< Dogs/>} />
        <Route path="/Cats" element={< Cats/>} />
        <Route path="/Others" element={< Others/>} />
        <Route path="/Donations" element={< Donations/>} />
        <Route path="/Contact" element={< Contact/>} />
        <Route path="/adopt/:id" element={<AdoptionPage />} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App