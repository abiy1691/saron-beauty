"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import BarberHero from "../assets/Barber.jpg"

const Barber = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const barberServices = [
    {
      id: 1,
      name: "Classic Haircut",
      image: "/placeholder.svg?height=300&width=400",
      price: "300 ETB",
      duration: "30 minutes",
      description: "Traditional men's haircut with precision cutting and styling.",
      fullDescription:
        "Experience the art of traditional barbering with our classic haircut service. Includes consultation, precision cutting with professional tools, styling, and finishing touches. Our skilled barbers ensure you leave looking sharp and confident.",
    },
    {
      id: 2,
      name: "Beard Trim & Shape",
      image: "/placeholder.svg?height=300&width=400",
      price: "200 ETB",
      duration: "20 minutes",
      description: "Professional beard trimming and shaping for the perfect look.",
      fullDescription:
        "Maintain your beard with our expert trimming and shaping service. We'll work with your facial structure to create the perfect beard shape, trim to your desired length, and provide styling tips for at-home maintenance.",
    },
    {
      id: 3,
      name: "Hot Towel Shave",
      image: "/placeholder.svg?height=300&width=400",
      price: "400 ETB",
      duration: "45 minutes",
      description: "Luxurious traditional shave with hot towels and straight razor.",
      fullDescription:
        "Indulge in the ultimate shaving experience with our hot towel shave. Includes pre-shave oil, hot towel treatment, straight razor shave, aftershave balm, and moisturizer. A relaxing and precise service that leaves your skin smooth and refreshed.",
    },
    {
      id: 4,
      name: "Haircut & Beard Combo",
      image: "/placeholder.svg?height=300&width=400",
      price: "450 ETB",
      duration: "50 minutes",
      description: "Complete grooming package with haircut and beard styling.",
      fullDescription:
        "Get the full barbershop experience with our combination service. Includes a precision haircut, beard trimming and shaping, styling, and finishing products. Perfect for maintaining a polished, professional appearance.",
    },
    {
      id: 5,
      name: "Mustache Trim",
      image: "/placeholder.svg?height=300&width=400",
      price: "100 ETB",
      duration: "15 minutes",
      description: "Precise mustache trimming and styling service.",
      fullDescription:
        "Keep your mustache looking neat and styled with our precision trimming service. Our barbers will shape and trim your mustache to complement your facial features and personal style preferences.",
    },
    {
      id: 6,
      name: "Hair Wash & Style",
      image: "/placeholder.svg?height=300&width=400",
      price: "150 ETB",
      duration: "25 minutes",
      description: "Refreshing hair wash with professional styling.",
      fullDescription:
        "Refresh and revitalize your hair with our wash and style service. Includes shampooing with premium products, conditioning treatment, blow-drying, and styling with professional-grade products for a polished finish.",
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
        style={{ backgroundImage: `url(${BarberHero})` }}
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
            Barber Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Traditional barbering with modern precision and style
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Barber Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert grooming services combining traditional techniques with modern style
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {barberServices.map((service) => (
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

export default Barber
