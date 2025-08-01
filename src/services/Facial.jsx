"use client"

import React from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, DollarSign } from "lucide-react"
import FacialHero from "../assets/Facial.jpg"

const Facial = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const facialServices = [
    {
      id: 1,
      name: "Classic European Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "800 ETB",
      duration: "60 minutes",
      description: "Deep cleansing facial with extraction, mask, and moisturizing treatment.",
      fullDescription:
        "Our signature European facial includes thorough skin analysis, deep cleansing, gentle exfoliation, professional extractions, customized mask treatment, and moisturizing. Perfect for maintaining healthy, glowing skin and addressing common skin concerns.",
    },
    {
      id: 2,
      name: "Anti-Aging Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "1200 ETB",
      duration: "75 minutes",
      description: "Advanced treatment targeting fine lines, wrinkles, and age spots.",
      fullDescription:
        "Combat signs of aging with our specialized anti-aging facial featuring peptide-rich serums, collagen-boosting treatments, and advanced techniques to reduce fine lines, improve skin elasticity, and restore youthful radiance to your complexion.",
    },
    {
      id: 3,
      name: "Hydrating Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "900 ETB",
      duration: "60 minutes",
      description: "Intensive moisture treatment for dry and dehydrated skin.",
      fullDescription:
        "Restore moisture balance with our hydrating facial designed for dry, dehydrated skin. Includes gentle cleansing, hydrating mask, moisture-locking serums, and intensive moisturizing treatment to leave your skin soft, supple, and glowing.",
    },
    {
      id: 4,
      name: "Acne Treatment Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "1000 ETB",
      duration: "70 minutes",
      description: "Specialized treatment for acne-prone and problematic skin.",
      fullDescription:
        "Clear and purify acne-prone skin with our targeted treatment facial. Features deep pore cleansing, salicylic acid treatment, professional extractions, antibacterial mask, and oil-control products to reduce breakouts and prevent future blemishes.",
    },
    {
      id: 5,
      name: "Brightening Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "1100 ETB",
      duration: "65 minutes",
      description: "Vitamin C treatment to brighten and even out skin tone.",
      fullDescription:
        "Achieve radiant, even-toned skin with our brightening facial featuring vitamin C serums, gentle exfoliation, and brightening mask. This treatment helps reduce dark spots, hyperpigmentation, and dullness while promoting a luminous complexion.",
    },
    {
      id: 6,
      name: "Sensitive Skin Facial",
      image: "/placeholder.svg?height=300&width=400",
      price: "850 ETB",
      duration: "55 minutes",
      description: "Gentle, soothing treatment designed for sensitive and reactive skin.",
      fullDescription:
        "Pamper sensitive skin with our gentle facial using hypoallergenic products and soothing techniques. Includes mild cleansing, calming mask, and protective moisturizers to reduce redness, irritation, and strengthen the skin barrier.",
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
        style={{ backgroundImage: `url(${FacialHero})` }}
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
            Facial Treatments
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl"
          >
            Rejuvenate and revitalize your skin with our expert treatments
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
            <h2 className="text-4xl font-bold text-[#606c38] mb-4">Our Facial Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional skincare treatments tailored to your unique skin needs and concerns
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {facialServices.map((service) => (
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

export default Facial
