"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import HairHero from "../assets/Hair.jpg"

const Hair = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const hairServices = [
    {
      id: 1,
      name: "Hair Cut & Style",
      image: "/placeholder.svg?height=300&width=400",
      price: "600 ETB",
      duration: "60 minutes",
      description: "Professional haircut with personalized styling and finishing.",
      fullDescription:
        "Transform your look with our expert hair cutting and styling service. Includes consultation, precision cutting, blow-drying, and styling with professional products. Our stylists work with your hair type and face shape to create the perfect look.",
    },
    {
      id: 2,
      name: "Hair Coloring",
      image: "/placeholder.svg?height=300&width=400",
      price: "1200 ETB",
      duration: "120 minutes",
      description: "Full hair coloring service with premium color products.",
      fullDescription:
        "Achieve your dream hair color with our professional coloring service. Using high-quality color products, we provide full coverage, color correction, and custom color matching. Includes color consultation, application, processing, and styling.",
    },
    {
      id: 3,
      name: "Highlights & Lowlights",
      image: "/placeholder.svg?height=300&width=400",
      price: "1500 ETB",
      duration: "150 minutes",
      description: "Dimensional color with highlights and lowlights for natural-looking depth.",
      fullDescription:
        "Add dimension and depth to your hair with our highlighting service. Using foil or cap techniques, we create natural-looking highlights and lowlights that complement your skin tone and enhance your hair's natural beauty.",
    },
    {
      id: 4,
      name: "Hair Treatment",
      image: "/placeholder.svg?height=300&width=400",
      price: "800 ETB",
      duration: "45 minutes",
      description: "Deep conditioning treatment to restore hair health and shine.",
      fullDescription:
        "Restore your hair's health and vitality with our intensive treatment service. Includes deep cleansing, protein or moisture treatment mask, scalp massage, and protective styling products to repair damage and enhance shine.",
    },
    {
      id: 5,
      name: "Hair Straightening",
      image: "/placeholder.svg?height=300&width=400",
      price: "2000 ETB",
      duration: "180 minutes",
      description: "Professional hair straightening for smooth, manageable hair.",
      fullDescription:
        "Achieve smooth, frizz-free hair with our professional straightening service. Using advanced techniques and products, we provide long-lasting results that reduce styling time and leave your hair silky and manageable.",
    },
    {
      id: 6,
      name: "Blowout & Style",
      image: "/placeholder.svg?height=300&width=400",
      price: "400 ETB",
      duration: "45 minutes",
      description: "Professional blowout with voluminous styling and finishing.",
      fullDescription:
        "Get salon-perfect hair with our signature blowout service. Includes shampooing, conditioning, precision blow-drying, and styling with professional tools and products for volume, shine, and long-lasting results.",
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
        style={{ backgroundImage: `url(${HairHero})` }}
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
            Hair Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Complete hair care solutions for every style and occasion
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Hair Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional hair care and styling services to help you look and feel your best
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {hairServices.map((service) => (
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

export default Hair
