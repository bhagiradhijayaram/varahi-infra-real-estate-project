import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectGallery = ({ images }) => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className="w-full max-w-[1350px] mx-auto px-4 py-20 overflow-hidden">
      <motion.div
        className="w-full max-w-[1350px] mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-4xl font-bold text-gray-800">Project Gallery</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Explore our project gallery to get a closer look at the design,
          layout, and ambience that define this development.
        </p>
      </motion.div>

      {/* Gallery Motion */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {images.map((img, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            whileHover={{
              scale: 1.01,
              y: -1,
              transition: { type: "spring", stiffness: 150, damping: 10 },
            }}
            className="group relative min-w-[300px] sm:min-w-[350px] md:min-w-[400px] flex-shrink-0 snap-center rounded-sm  overflow-hidden cursor-pointer"
            onClick={() => setSelectedImg(img)}
          >
            <img
              src={img}
              alt={`Project Image ${index + 1}`}
              className="w-full h-64 md:h-72 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <button className="px-5 py-2 bg-white text-black font-semibold rounded-lg shadow hover:bg-gray-100 transition duration-300">
                View
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal Preview with Smooth Motion */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.img
              src={selectedImg}
              alt="Selected Project"
              className="max-h-[90%] max-w-[90%] rounded-lg shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectGallery;
