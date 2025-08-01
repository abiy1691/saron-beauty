"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import EyelashHero from "../assets/Eyelash.jpg"

const Eyelash = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const eyelashServices = [
    {
      id: 1,
      name: "Classic Eyelash Extensions",
      image: "/placeholder.svg?height=300&width=400",
      price: "1000 ETB",
      duration: "120 minutes",
      description: "Natural-looking individual lash extensions for enhanced length and volume.",
      fullDescription:
        "Achieve naturally beautiful lashes with our classic extension service. Each individual lash is carefully applied to your natural lashes using premium synthetic fibers. Results last 4-6 weeks with proper care and maintenance.",
    },
    {
      id: 2,
      name: "Volume Eyelash Extensions",
      image: "/placeholder.svg?height=300&width=400",
      price: "1500 ETB",
      duration: "150 minutes",
      description: "Dramatic volume lashes using multiple ultra-fine extensions per natural lash.",
      fullDescription:
        "Create stunning, dramatic volume with our advanced volume technique. Multiple ultra-fine lashes are applied to each natural lash, creating a full, fluffy appearance. Perfect for special occasions or those who love a glamorous look.",
    },
    {
      id: 3,
      name: "Hybrid Eyelash Extensions",
      image: "/placeholder.svg?height=300&width=400",
      price: "1300 ETB",
      duration: "135 minutes",
      description: "Perfect blend of classic and volume techniques for textured, natural fullness.",
      fullDescription:
        "Get the best of both worlds with our hybrid technique, combining classic and volume methods. This creates a textured, naturally full look with varying lengths and densities for a beautifully imperfect, natural appearance.",
    },
    {
      id: 4,
      name: "Eyelash Lift & Tint",
      image: "/placeholder.svg?height=300&width=400",
      price: "600 ETB",
      duration: "60 minutes",
      description: "Natural lash enhancement with lifting and tinting for defined, curled lashes.",
      fullDescription:
        "Enhance your natural lashes with our lift and tint service. The lifting process curls your lashes from the root, while tinting darkens them for definition. Results last 6-8 weeks and require no daily maintenance.",
    },
    {
      id: 5,
      name: "Eyelash Extension Fill",
      image: "/placeholder.svg?height=300&width=400",
      price: "700 ETB",
      duration: "75 minutes",
      description: "Maintenance service to refresh and refill your existing eyelash extensions.",
      fullDescription:
        "Maintain your beautiful lash extensions with our fill service. We remove outgrown extensions and apply new ones to keep your lashes looking full and fresh. Recommended every 2-3 weeks for optimal results.",
    },
    {
      id: 6,
      name: "Eyelash Extension Removal",
      image: "/placeholder.svg?height=300&width=400",
      price: "300 ETB",
      duration: "30 minutes",
      description: "Safe and gentle removal of eyelash extensions without damage to natural lashes.",
      fullDescription:
        "Safely remove your eyelash extensions with our professional removal service. Using specialized products and techniques, we ensure your natural lashes remain healthy and undamaged throughout the process.",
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
        style={{ backgroundImage: `url(${EyelashHero})` }}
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
            Eyelash Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Beautiful, long-lasting eyelash enhancements for stunning eyes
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Eyelash Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional eyelash extensions and treatments to enhance your natural beauty
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {eyelashServices.map((service) => (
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

export default Eyelash
