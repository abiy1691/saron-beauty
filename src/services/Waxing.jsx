"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import WaxingHero from "../assets/Waxing.jpg"

const Waxing = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const waxingServices = [
    {
      id: 1,
      name: "Full Leg Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "800 ETB",
      duration: "60 minutes",
      description: "Complete leg hair removal from thigh to ankle for smooth, hair-free legs.",
      fullDescription:
        "Achieve silky smooth legs with our full leg waxing service. Using premium wax, we remove hair from your entire leg, from thigh to ankle, leaving your skin smooth and hair-free for weeks. Includes post-wax soothing treatment.",
    },
    {
      id: 2,
      name: "Half Leg Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "500 ETB",
      duration: "40 minutes",
      description: "Lower leg hair removal from knee to ankle for smooth, beautiful legs.",
      fullDescription:
        "Perfect for maintaining smooth lower legs, our half leg waxing service removes hair from knee to ankle. Ideal for regular maintenance or those who prefer to focus on the most visible areas of their legs.",
    },
    {
      id: 3,
      name: "Brazilian Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "1000 ETB",
      duration: "45 minutes",
      description: "Complete intimate area hair removal for a clean, smooth finish.",
      fullDescription:
        "Our professional Brazilian waxing service provides complete hair removal from the intimate area. Performed by experienced technicians in a private, comfortable environment using gentle techniques and high-quality wax for optimal results.",
    },
    {
      id: 4,
      name: "Bikini Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "600 ETB",
      duration: "30 minutes",
      description: "Bikini line hair removal for a clean, beach-ready look.",
      fullDescription:
        "Get beach-ready with our bikini waxing service. We remove unwanted hair from the bikini line area, ensuring you feel confident in swimwear. Quick, efficient service with minimal discomfort and long-lasting results.",
    },
    {
      id: 5,
      name: "Underarm Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "300 ETB",
      duration: "20 minutes",
      description: "Quick and effective underarm hair removal for smooth, confident arms.",
      fullDescription:
        "Maintain smooth, hair-free underarms with our professional waxing service. Quick and efficient, this treatment removes hair from the root, providing longer-lasting results than shaving and reducing the risk of ingrown hairs.",
    },
    {
      id: 6,
      name: "Full Body Waxing",
      image: "/placeholder.svg?height=300&width=400",
      price: "2000 ETB",
      duration: "150 minutes",
      description: "Complete body hair removal service for total smoothness and confidence.",
      fullDescription:
        "Experience total body smoothness with our comprehensive full body waxing service. Includes legs, arms, underarms, bikini area, and any other desired areas. Perfect for special occasions or those who prefer complete hair removal.",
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
        style={{ backgroundImage: `url(${WaxingHero})` }}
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
            Waxing Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Professional hair removal services for smooth, long-lasting results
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Waxing Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional hair removal services using premium wax for smooth, long-lasting results
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {waxingServices.map((service) => (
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

export default Waxing
