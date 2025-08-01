"use client"

import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showServices, setShowServices] = useState(false)
  const [activeLink, setActiveLink] = useState("home")
  const location = useLocation()

  const services = ["Massages", "Nail", "Facial", "Barber", "Hair", "Eyelash", "Eyebrows", "Waxing"]

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setIsVisible(false)
        } else {
          setIsVisible(true)
        }
        setLastScrollY(window.scrollY)
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar)
      return () => {
        window.removeEventListener("scroll", controlNavbar)
      }
    }
  }, [lastScrollY])

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setActiveLink(sectionId)
    setIsOpen(false)
  }

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName)
    setIsOpen(false)
  }

  const handleServiceClick = (service) => {
    setShowServices(false)
    setIsOpen(false)
  }

  const makePhoneCall = () => {
    window.location.href = "tel:+251911234567"
  }

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#fdf0d5] shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="text-[#9d8189] text-2xl font-bold">
              Beauty Salon
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <motion.div
              className="ml-10 flex items-baseline space-x-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                to="/"
                onClick={() => handleLinkClick("home")}
                className={`text-black hover:text-[#9d8189] text-sm font-medium transition-all duration-300 ${
                  activeLink === "home" ? "text-[#9d8189] underline underline-offset-4 decoration-[#9d8189]" : ""
                }`}
              >
                Home
              </Link>

              <span
                onClick={() => scrollToSection("about")}
                className={`text-black hover:text-[#9d8189] text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeLink === "about" ? "text-[#9d8189] underline underline-offset-4 decoration-[#9d8189]" : ""
                }`}
              >
                About Us
              </span>

              <div
                className="relative"
                onMouseEnter={() => setShowServices(true)}
                onMouseLeave={() => setShowServices(false)}
              >
                <span className="text-black hover:text-[#9d8189] text-sm font-medium transition-all duration-300 flex items-center cursor-pointer">
                  Services
                  <motion.div animate={{ rotate: showServices ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </motion.div>
                </span>

                <AnimatePresence>
                  {showServices && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 border border-gray-200"
                    >
                      {services.map((service, index) => (
                        <motion.div
                          key={service}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                          <Link
                            to={`/services/${service.toLowerCase()}`}
                            onClick={() => handleServiceClick(service)}
                            className="block px-4 py-2 text-sm text-black hover:text-[#9d8189] hover:bg-gray-50 transition-all duration-200 font-medium"
                          >
                            {service}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/gallery"
                onClick={() => handleLinkClick("gallery")}
                className={`text-black hover:text-[#9d8189] text-sm font-medium transition-all duration-300 ${
                  activeLink === "gallery" ? "text-[#9d8189] underline underline-offset-4 decoration-[#9d8189]" : ""
                }`}
              >
                Gallery
              </Link>

              <span
                onClick={() => scrollToSection("contact")}
                className={`text-black hover:text-[#9d8189] text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeLink === "contact" ? "text-[#9d8189] underline underline-offset-4 decoration-[#9d8189]" : ""
                }`}
              >
                Contact
              </span>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={makePhoneCall}
                className="bg-[#9d8189] hover:bg-[#9d8189]/80 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Book Now
              </motion.button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-[#9d8189] focus:outline-none transition-colors duration-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#fdf0d5] border-t border-[#9d8189]/20"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className="text-black hover:text-[#9d8189] block px-3 py-2 text-base font-medium transition-colors duration-300"
                onClick={() => handleLinkClick("home")}
              >
                Home
              </Link>

              <span
                onClick={() => scrollToSection("about")}
                className="text-black hover:text-[#9d8189] block px-3 py-2 text-base font-medium transition-colors duration-300 cursor-pointer"
              >
                About Us
              </span>

              <div className="px-3 py-2">
                <span
                  onClick={() => setShowServices(!showServices)}
                  className="text-black hover:text-[#9d8189] text-base font-medium flex items-center transition-colors duration-300 cursor-pointer"
                >
                  Services
                  <motion.div
                    animate={{ rotate: showServices ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-1"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </span>

                <AnimatePresence>
                  {showServices && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-4 mt-2 space-y-1 overflow-hidden"
                    >
                      {services.map((service, index) => (
                        <motion.div
                          key={service}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                          <Link
                            to={`/services/${service.toLowerCase()}`}
                            className="text-black hover:text-[#9d8189] block py-1 text-sm transition-colors duration-300"
                            onClick={() => handleServiceClick(service)}
                          >
                            {service}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/gallery"
                className="text-black hover:text-[#9d8189] block px-3 py-2 text-base font-medium transition-colors duration-300"
                onClick={() => handleLinkClick("gallery")}
              >
                Gallery
              </Link>

              <span
                onClick={() => scrollToSection("contact")}
                className="text-black hover:text-[#9d8189] block px-3 py-2 text-base font-medium transition-colors duration-300 cursor-pointer"
              >
                Contact
              </span>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={makePhoneCall}
                className="bg-[#9d8189] hover:bg-[#9d8189]/80 text-white block px-3 py-2 text-base font-medium w-full text-left rounded-md mx-3 mt-2 transition-all duration-300"
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
