import { useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import properties from "../data/properties.json";

const Carousel = () => {
  const [activeTab, setActiveTab] = useState(properties[0].name);

  const activeData = properties.find((item) => item.name === activeTab);

  // Automatic carousel
  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = properties.findIndex(
        (item) => item.name === activeTab
      );
      const nextIndex = (currentIndex + 1) % properties.length;
      setActiveTab(properties[nextIndex].name);
    }, 10000); // change every 10s

    return () => clearInterval(interval);
  }, [activeTab]);

  // Framer Motion variants
  const bottomToTopVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0 }, // fade out only, no top-to-bottom
  };

  return (
    <section className="flex flex-col lg:flex-row justify-between items-center gap-10 mt-10">
      <div className="flex flex-col gap-4 w-full max-w-xl text-center lg:text-left">
        <AnimatePresence mode="wait">
          {activeData && (
            <motion.div
              key={activeData.id}
              variants={bottomToTopVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <div
                className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold mx-auto lg:mx-0"
                style={{ backgroundColor: activeData.bgColor }}
              >
                {activeData.id.toString().padStart(2, "0")}
              </div>
              <h3 className="text-2xl font-semibold">{activeData.name}</h3>
              <p className="text-gray-700">{activeData.description}</p>
              <a href="#" className="font-bold flex items-center gap-1">
                Learn more <GoArrowRight size={15} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {activeData && (
            <motion.div
              key={activeData.id + "-image"}
              variants={bottomToTopVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <img
                src={activeData.image}
                alt={activeData.name}
                className="w-full h-auto rounded-lg object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {activeData && (
          <div className="flex flex-nowrap gap-4 mt-4 overflow-x-auto">
            {properties.map((tab) => {
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.name)}
                  className={`px-1 py-2 whitespace-nowrap rounded-t-md font-medium transition-colors duration-300 ${
                    isActive ? "text-black" : "text-gray-600 hover:text-black"
                  }`}
                  style={
                    isActive ? { borderBottom: `3px solid ${tab.bgColor}` } : {}
                  }
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Carousel;
