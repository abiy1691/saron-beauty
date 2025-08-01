import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { FaFacebook, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa"
import { motion } from "framer-motion"

const Footer = () => {
  return (
    <footer className="bg-[#fdf0d5] text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 text-[#9d8189]">Beauty Salon</h3>
            <p className="text-black mb-4 leading-relaxed">
              Your premier destination for luxury beauty services and relaxation.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, color: "#9d8189" }}
                href="#"
                className="text-blue-600 hover:text-[#9d8189] transition-colors"
              >
                <FaFacebook size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: "#9d8189" }}
                href="#"
                className="text-pink-600 hover:text-[#9d8189] transition-colors"
              >
                <FaInstagram size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: "#9d8189" }}
                href="#"
                className="text-green-500 hover:text-[#9d8189] transition-colors"
              >
                <FaWhatsapp size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: "#9d8189" }}
                href="#"
                className="text-black hover:text-[#9d8189] transition-colors"
              >
                <FaTiktok size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4 text-[#9d8189]">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-[#9d8189]" />
                <span className="text-black hover:text-[#9d8189] transition-colors cursor-pointer">
                  22 Tigat Building, Addis Ababa
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#9d8189]" />
                <a href="tel:+251911234567" className="text-black hover:text-[#9d8189] transition-colors">
                  +251 91 123 4567
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#9d8189]" />
                <a href="mailto:info@beautysalon.com" className="text-black hover:text-[#9d8189] transition-colors">
                  info@beautysalon.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4 text-[#9d8189]">Working Hours</h4>
            <div className="space-y-2 text-black">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-[#9d8189]" />
                <div>
                  <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4 text-[#9d8189]">Find Us</h4>
            <div className="h-32 rounded-lg overflow-hidden">
              <MapContainer center={[9.0192, 38.7525]} zoom={15} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />
                <Marker position={[9.0192, 38.7525]}>
                  <Popup>
                    Beauty Salon
                    <br />
                    22 Tigat Building
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-[#9d8189]/20 mt-8 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-black">&copy; {new Date().getFullYear()} Beauty Salon. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
