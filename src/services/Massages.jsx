"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import NailHero from "../assets/Nail.jpg"

const Nail = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const nailServices = [
    {
      id: 1,
      name: "Classic Manicure",
      image: "/placeholder.svg?height=300&width=400",
      price: "500 ETB",
      duration: "45 minutes",
      description: "Traditional nail care with cuticle treatment, shaping, and polish application.",
      fullDescription:
        "Our classic manicure includes nail trimming, shaping, cuticle care, hand massage, and your choice of nail polish. Perfect for maintaining healthy, beautiful nails with a timeless look.",
    },
    {
      id: 2,
      name: "Gel Manicure",
      image: "/placeholder.svg?height=300&width=400",
      price: "800 ETB",
      duration: "60 minutes",
      description: "Long-lasting gel polish that stays chip-free for weeks.",
      fullDescription:
        "Experience the durability of gel polish with our professional gel manicure. Includes nail preparation, base coat, two coats of gel color, top coat, and UV curing for a glossy finish that lasts up to 3 weeks.",
    },
    {
      id: 3,
      name: "French Manicure",
      image: "/placeholder.svg?height=300&width=400",
      price: "600 ETB",
      duration: "50 minutes",
      description: "Elegant white tips with natural pink base for a sophisticated look.",
      fullDescription:
        "The timeless French manicure featuring perfectly shaped nails with clean white tips and a natural pink base. Includes cuticle care, nail shaping, and a glossy top coat for that classic, elegant appearance.",
    },
    {
      id: 4,
      name: "Nail Art Design",
      image: "/placeholder.svg?height=300&width=400",
      price: "1000 ETB",
      duration: "90 minutes",
      description: "Creative and personalized nail art designs.",
      fullDescription:
        "Express your personality with custom nail art designs. Our skilled technicians create unique patterns, decorative elements, and artistic designs tailored to your style preferences using high-quality materials and techniques.",
    },
    {
      id: 5,
      name: "Pedicure",
      image: "/placeholder.svg?height=300&width=400",
      price: "700 ETB",
      duration: "75 minutes",
      description: "Complete foot care with exfoliation, massage, and polish.",
      fullDescription:
        "Relax with our comprehensive pedicure service including foot soaking, callus removal, exfoliation, cuticle care, nail trimming and shaping, moisturizing massage, and polish application for beautiful, healthy feet.",
    },
    {
      id: 6,
      name: "Acrylic Nails",
      image: "/placeholder.svg?height=300&width=400",
      price: "1200 ETB",
      duration: "120 minutes",
      description: "Durable artificial nail extensions for length and strength.",
      fullDescription:
        "Transform your nails with professional acrylic extensions. Perfect for those wanting longer, stronger nails. Includes nail preparation, tip application or sculpting, acrylic overlay, shaping, and your choice of finish.",
    },
  ]

  const [expandedService, setExpandedService] = React.useState(null)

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

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${NailHero})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="relative z-10 text-center text-white"
        >
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="text-5xl md:text-6xl font-bold mb-4 text-[#606c38]"
          >
            Nail Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Professional nail care and beautiful designs
          </motion.p>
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Nail Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From classic manicures to creative nail art, we offer comprehensive nail care services
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {nailServices.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#606c38] mb-2">{service.name}</h3>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span className="font-semibold">{service.price}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{service.duration}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-4">
                    {expandedService === service.id ? service.fullDescription : service.description}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                    className="text-[#606c38] hover:text-[#606c38]/80 font-semibold transition-colors duration-200"
                  >
                    {expandedService === service.id ? "Read Less" : "Read More"}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-4 bg-[#606c38] hover:bg-[#606c38]/80 text-white py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Nail
