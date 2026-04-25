import { useState } from "react";
import properties from "../data/properties.json";
import { MdKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";
import { GoArrowRight } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";

const Accordion = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="w-full my-10">
      <div className="max-w-[1300px] mx-auto">
        <ul className="space-y-6">
          {properties.map((property, index) => {
            const isActive = activeId === index;
            return (
              <li key={index} className="border-b border-gray-700 pb-4">
                {/* Header */}
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold mx-auto lg:mx-0"
                      style={{ backgroundColor: property.bgColor }}
                    >
                      {property.id.toString().padStart(2, "0")}
                    </div>
                    <p className="text-lg md:text-xl font-medium text-black text-left">
                      {property.name}
                    </p>
                  </div>

                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-700"
                  >
                    {isActive ? (
                      <MdOutlineKeyboardArrowUp size={26} />
                    ) : (
                      <MdKeyboardArrowDown size={26} />
                    )}
                  </motion.div>
                </div>

                {/* Content */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-4 text-black text-left">
                        <p className="leading-relaxed text-gray-800 text-sm sm:text-base">
                          {property.description}
                        </p>

                        <a
                          href="#"
                          className="font-semibold flex items-center gap-1 "
                        >
                          Learn more <GoArrowRight size={15} />
                        </a>

                        <img
                          src={property.image}
                          alt={property.name}
                          className="w-full  object-cover rounded-lg shadow-md mt-3"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Accordion;
