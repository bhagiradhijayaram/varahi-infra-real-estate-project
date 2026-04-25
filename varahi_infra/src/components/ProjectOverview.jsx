import { FaTree, FaMapMarkedAlt, FaShieldAlt, FaRoad } from "react-icons/fa";
import { motion } from "framer-motion";
import { MdCheckCircle } from "react-icons/md";

const ProjectOverview = ({ aboutProjectInfo }) => {
  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1350px] mx-auto">
      {aboutProjectInfo.map((feature, index) => (
        <motion.div
          key={index}
          className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: index * 0.15,
            ease: "easeOut",
          }}
        >
          <div className="flex items-center gap-3">
            <MdCheckCircle className="text-green-600 text-3xl shrink-0" />
            <h3 className="text-lg font-semibold text-gray-800 leading-snug">
              {feature}
            </h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectOverview;
