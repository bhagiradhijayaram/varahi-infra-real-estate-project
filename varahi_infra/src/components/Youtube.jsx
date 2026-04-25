import React from "react";
import { motion } from "framer-motion";

const YouTube = () => {
  const videos = [
    "https://www.youtube.com/embed/ulvL9jfwNgE",
    "https://www.youtube.com/embed/AylCXLiF1BU",
    "https://www.youtube.com/embed/U84F-YZPAus",
    "https://www.youtube.com/embed/xjHKKqzPg6M",
  ];

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="py-16 bg-gray-100">
      {/* Heading Section */}
      <motion.div
        className="text-center mb-12 px-4"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-semibold mb-4">
          Follow Us on YouTube!
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Watch videos about our open plots, township developments, investment
          tips, and success stories from our happy clients. Stay informed and
          make smarter property decisions.
        </p>
      </motion.div>

      {/* Video Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            className="aspect-w-16 aspect-h-9"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <iframe
              src={video}
              title={`YouTube video ${index + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-54 rounded-xl shadow-lg"
            ></iframe>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default YouTube;
