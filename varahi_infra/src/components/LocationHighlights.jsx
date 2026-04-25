import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

const LocationHighlights = ({ locationHighlightsInfo }) => {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Heading */}
      <motion.div
        className="w-full max-w-[1350px] mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-gray-800">
          Location Highlights
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Located in a prime area with excellent connectivity to schools,
          hospitals, and shopping centers, offering both comfort and
          convenience.
        </p>
      </motion.div>

      {/* Highlights Grid */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-[1350px] mx-auto">
        {locationHighlightsInfo.map((item, index) => (
          <motion.div
            key={index}
            className="relative bg-white/60 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="absolute -top-6 bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300">
              <FaMapMarkerAlt className="text-xl" />
            </div>

            <h3 className="mt-8 text-xl font-semibold text-gray-800">
              {item.place}
            </h3>
            <p className="text-gray-600 mt-2 text-base font-medium">
              {item.time}
            </p>

            {/* Decorative underline */}
            <div className="mt-4 w-12 h-1 bg-blue-500 rounded-full group-hover:w-20 transition-all duration-300"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LocationHighlights;
