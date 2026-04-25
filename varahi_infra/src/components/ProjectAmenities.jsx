import amenities from "../data/amenities.json";
import { motion } from "framer-motion";

const ProjectAmenities = () => {
  return (
    <section className="bg-[rgb(244,243,238)] px-4 py-10">
      <motion.div
        className="w-full max-w-[1350px] mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-gray-800">Project Amenities</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Experience a range of modern amenities designed for comfort,
          convenience, and leisure — ensuring a balanced lifestyle for every
          resident.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 w-full max-w-[1350px] mx-auto">
        {amenities.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.02,
              y: -8,
              transition: { type: "spring", stiffness: 150, damping: 10 },
            }}
            className="flex flex-col items-center text-center p-6 rounded-2xl shadow hover:shadow-md 
            transition-all duration-500 ease-in-out hover:scale-101"
          >
            <motion.div
              whileHover={{ rotate: 8, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="w-22 h-22 bg-blue-600 rounded-full border-5 border-white p-2 transform transition-transform duration-500 hover:rotate-6"
            >
              <img
                src={item.image}
                alt={item.title}
                className="object-contain mb-4"
              />
            </motion.div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectAmenities;
