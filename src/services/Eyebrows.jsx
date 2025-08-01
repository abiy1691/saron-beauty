"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import EyebrowsHero from "../assets/Eyebrows.jpg"

const Eyebrows = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const eyebrowServices = [
    {
      id: 1,
      name: "Eyebrow Threading",
      image: "/placeholder.svg?height=300&width=400",
      price: "200 ETB",
      duration: "20 minutes",
      description: "Precise eyebrow shaping using traditional threading technique.",
      fullDescription:
        "Achieve perfectly shaped eyebrows with our traditional threading service. This ancient technique uses twisted cotton thread to remove unwanted hair with precision, creating clean lines and beautiful arches that complement your facial features.",
    },
    {
      id: 2,
      name: "Eyebrow Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "250 ETB",
      duration: "25 minutes",
      description: "Quick and effective eyebrow shaping with professional waxing.",
      fullDescription:
        "Get smooth, well-defined eyebrows with our professional waxing service. Using high-quality wax, we remove unwanted hair quickly and efficiently, then shape and trim your brows to perfection for a polished, long-lasting result.",
    },
    {
      id: 3,
      name: "Eyebrow Tinting",
      image: "/placeholder.svg?height=300&width=400",
      price: "300 ETB",
      duration: "30 minutes",
      description: "Semi-permanent eyebrow coloring for fuller, more defined brows.",
      fullDescription:
        "Enhance your eyebrows with our professional tinting service. Using safe, semi-permanent dyes, we darken and define your brows, creating the appearance of fuller, more prominent eyebrows that last 4-6 weeks.",
    },
    {
      id: 4,
      name: "Eyebrow Lamination",
      image: "/placeholder.svg?height=300&width=400",
      price: "600 ETB",
      duration: "45 minutes",
      description: "Brow lamination treatment for fuller, fluffier, and more defined eyebrows.",
      fullDescription:
        "Transform your eyebrows with our lamination treatment that creates the appearance of fuller, fluffier brows. This process lifts and sets your brow hairs in place, giving you a feathery, well-groomed look that lasts 6-8 weeks.",
    },
    {
      id: 5,
      name: "Henna Brows",
      image: "/placeholder.svg?height=300&width=400",
      price: "400 ETB",
      duration: "40 minutes",
      description: "Natural henna treatment for long-lasting eyebrow color and definition.",
      fullDescription:
        "Experience natural eyebrow enhancement with our henna brow service. Using 100% natural henna, we create rich, long-lasting color that stains both the hair and skin, providing fuller-looking brows that last up to 6 weeks.",
    },
    {
      id: 6,
      name: "Eyebrow Microblading Consultation",
      image: "/placeholder.svg?height=300&width=400",
      price: "500 ETB",
      duration: "60 minutes",
      description: "Professional consultation for semi-permanent eyebrow microblading treatment.",
      fullDescription:
        "Begin your microblading journey with our comprehensive consultation. We'll assess your facial features, discuss your desired look, perform a patch test, and create a customized treatment plan for your semi-permanent eyebrow enhancement.",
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
        style={{ backgroundImage: `url(${EyebrowsHero})` }}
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
            Eyebrow Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Perfect eyebrow shaping and enhancement for your unique features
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Eyebrow Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional eyebrow shaping, tinting, and enhancement services for perfectly defined brows
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {eyebrowServices.map((service) => (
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

export default Eyebrows
