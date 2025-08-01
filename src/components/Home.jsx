import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import { toast } from "react-toastify"
import { Phone, Mail, MapPin } from "lucide-react"
import { FaFacebook, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Import images
import HeroImage from "../assets/hero-Bg.jpg"
import MassagesImg from "../assets/Massages.jpg"
import NailImg from "../assets/Nail.jpg"
import FacialImg from "../assets/Facial.jpg"
import BarberImg from "../assets/Barber.jpg"
import HairImg from "../assets/Hair.jpg"
import EyelashImg from "../assets/Eyelash.jpg"
import EyebrowsImg from "../assets/Eyebrows.jpg"
import WaxingImg from "../assets/Waxing.jpg"
import AboutImg from "../assets/about-us.jpg"
import Testimonial1 from "../assets/testimonial1.jpg"
import Testimonial2 from "../assets/testimonial2.jpg"

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [errors, setErrors] = useState({})
  const [showMoreAbout, setShowMoreAbout] = useState(false)

  const services = [
    { name: "Massages", image: MassagesImg, description: "Relaxing therapeutic massages" },
    { name: "Nail", image: NailImg, description: "Professional nail care services" },
    { name: "Facial", image: FacialImg, description: "Rejuvenating facial treatments" },
    { name: "Barber", image: BarberImg, description: "Expert barbering services" },
    { name: "Hair", image: HairImg, description: "Complete hair styling solutions" },
    { name: "Eyelash", image: EyelashImg, description: "Beautiful eyelash extensions" },
    { name: "Eyebrows", image: EyebrowsImg, description: "Perfect eyebrow shaping" },
    { name: "Waxing", image: WaxingImg, description: "Professional waxing services" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      image: Testimonial1,
      rating: 5,
      text: "Amazing service! The staff is professional and the results are outstanding. I always leave feeling beautiful and refreshed.",
    },
    {
      name: "Emily Davis",
      image: Testimonial2,
      rating: 5,
      text: "Best beauty salon in the city! The atmosphere is relaxing and the treatments are top-notch. Highly recommended!",
    },
    {
      name: "Emily Davis",
      image: Testimonial2,
      rating: 5,
      text: "Best beauty salon in the city! The atmosphere is relaxing and the treatments are top-notch. Highly recommended!",
    },
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone is required"
    if (!formData.service) newErrors.service = "Please select a service"
    if (!formData.message.trim()) newErrors.message = "Message is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      toast.success("Message submitted successfully!")
      setFormData({ name: "", email: "", phone: "", service: "", message: "" })
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [aboutRef, aboutInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: false })
  const [testimonialsRef, testimonialsInView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="relative z-10 text-center text-white px-4"
        >
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 text-[#9d8189]">
            Welcome to Beauty Salon
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white leading-relaxed"
          >
            Experience luxury and relaxation with our premium beauty services
          </motion.p>
          <motion.button
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
            className="bg-[#9d8189] hover:bg-[#9d8189]/80 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
          >
            Book Your Appointment
          </motion.button>
        </motion.div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-[#9d8189] mb-4"
            >
              Our Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black max-w-2xl mx-auto leading-relaxed"
            >
              Discover our wide range of professional beauty services designed to make you look and feel your best
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {/* Massages Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/massages">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${MassagesImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Massages
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Nail Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/nail">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${NailImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Nail
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Facial Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/facial">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${FacialImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Facial
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Barber Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/barber">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${BarberImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Barber
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Hair Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/hair">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${HairImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Hair
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Eyelash Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/eyelash">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${EyelashImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Eyelash
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Eyebrows Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/eyebrows">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${EyebrowsImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Eyebrows
                  </h3>
                </div>
              </Link>
            </motion.div>

            {/* Waxing Service */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-xl h-80"
            >
              <Link to="/services/waxing">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${WaxingImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg">
                    Waxing
                  </h3>
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" ref={aboutRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={aboutInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-[#9d8189] mb-6"
              >
                About Us
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-black mb-6 leading-relaxed"
              >
                With over 10 years of experience in the beauty industry, we are committed to providing exceptional
                services that enhance your natural beauty and boost your confidence.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-black mb-6 leading-relaxed"
              >
                Our team of skilled professionals uses only the finest products and latest techniques to ensure you
                receive the best possible care. We believe that everyone deserves to feel beautiful and pampered.
              </motion.p>

              {showMoreAbout && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-black mb-6 leading-relaxed"
                  >
                    Located in the heart of Addis Ababa, our salon features state-of-the-art equipment and a relaxing
                    atmosphere designed to make your visit truly memorable. We pride ourselves on staying current with
                    the latest beauty trends and techniques while maintaining the highest standards of hygiene and
                    safety.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-black mb-6 leading-relaxed"
                  >
                    Our mission is to provide a sanctuary where you can escape the stresses of daily life and emerge
                    feeling refreshed, confident, and beautiful. Every service is tailored to your individual needs and
                    preferences.
                  </motion.p>
                </motion.div>
              )}

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.05, backgroundColor: "#9d8189", color: "white" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMoreAbout(!showMoreAbout)}
                className="border-2 border-[#9d8189] text-[#9d8189] hover:bg-[#9d8189] hover:text-white px-6 py-3 rounded-lg transition-all duration-300 font-semibold"
              >
                {showMoreAbout ? "Show Less" : "Learn More"}
              </motion.button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={AboutImg || "/placeholder.svg"}
                alt="About Us"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section ref={statsRef} className="py-20 bg-[#9d8189]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false }}
              className="text-white"
            >
              <div className="text-5xl font-bold mb-2">
                <CountUp end={5000} duration={2.5} />+
              </div>
              <p className="text-xl">Happy Customers</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false }}
              className="text-white"
            >
              <div className="text-5xl font-bold mb-2">
                <CountUp end={10} duration={2.5} />+
              </div>
              <p className="text-xl">Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: false }}
              className="text-white"
            >
              <div className="text-5xl font-bold mb-2">
                <CountUp end={25} duration={2.5} />+
              </div>
              <p className="text-xl">Team Members</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={testimonialsInView ? "visible" : "hidden"}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-[#9d8189] mb-4"
            >
              What Our Clients Say
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black leading-relaxed"
            >
              Read testimonials from our satisfied customers
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={testimonialsInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center p-8"
              >
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full object-cover mb-4"
                />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    >
                      ⭐
                    </motion.div>
                  ))}
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-black italic leading-relaxed mb-4"
                >
                  "{testimonial.text}"
                </motion.p>
                <motion.h4
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="font-bold text-lg text-[#9d8189]"
                >
                  {testimonial.name}
                </motion.h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold text-[#9d8189] mb-4"
            >
              Contact Us
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-black leading-relaxed"
            >
              Get in touch to book your appointment
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="name" className="block text-[#9d8189] font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9d8189] bg-white text-black placeholder-gray-400 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="email" className="block text-[#9d8189] font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9d8189] bg-white text-black placeholder-gray-400 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="phone" className="block text-[#9d8189] font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9d8189] bg-white text-black placeholder-gray-400 ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="service" className="block text-[#9d8189] font-semibold mb-2">
                    Select Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9d8189] bg-white text-black ${
                      errors.service ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.name} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="message" className="block text-[#9d8189] font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your requirements or any special requests"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9d8189] bg-white text-black placeholder-gray-400 resize-none ${
                      errors.message ? "border-red-500" : "border-gray-300"
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </motion.div>

                <motion.button
                  type="submit"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-[#9d8189] hover:bg-[#9d8189]/80 text-white py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-2xl font-bold text-[#9d8189] mb-6"
                >
                  Get in Touch
                </motion.h3>
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex items-center"
                  >
                    <MapPin className="w-6 h-6 text-[#9d8189] mr-3" />
                    <span className="text-black hover:text-[#9d8189] transition-colors cursor-pointer">
                      22 Tigat Building, Addis Ababa, Ethiopia
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex items-center"
                  >
                    <Phone className="w-6 h-6 text-[#9d8189] mr-3" />
                    <a href="tel:+251911234567" className="text-black hover:text-[#9d8189] transition-colors">
                      +251 91 123 4567
                    </a>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex items-center"
                  >
                    <Mail className="w-6 h-6 text-[#9d8189] mr-3" />
                    <a href="mailto:info@beautysalon.com" className="text-black hover:text-[#9d8189] transition-colors">
                      info@beautysalon.com
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  className="flex space-x-4 mt-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <motion.a
                    whileHover={{ scale: 1.1, color: "#9d8189" }}
                    href="#"
                    className="text-blue-600 hover:text-[#9d8189] transition-colors"
                  >
                    <FaFacebook size={28} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, color: "#9d8189" }}
                    href="#"
                    className="text-pink-600 hover:text-[#9d8189] transition-colors"
                  >
                    <FaInstagram size={28} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, color: "#9d8189" }}
                    href="#"
                    className="text-green-500 hover:text-[#9d8189] transition-colors"
                  >
                    <FaWhatsapp size={28} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, color: "#9d8189" }}
                    href="#"
                    className="text-black hover:text-[#9d8189] transition-colors"
                  >
                    <FaTiktok size={28} />
                  </motion.a>
                </motion.div>
              </div>

              {/* Map */}
              <motion.div
                className="h-64 rounded-lg overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <MapContainer center={[9.0192, 38.7525]} zoom={15} style={{ height: "100%", width: "100%" }}>
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[9.0192, 38.7525]}>
                    <Popup>
                      Beauty Salon
                      <br />
                      22 Tigat Building, Addis Ababa
                    </Popup>
                  </Marker>
                </MapContainer>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
