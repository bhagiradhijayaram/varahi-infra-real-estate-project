import { useState } from "react";
import faqs from "../data/faq.json";
import { MdKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";
import { motion } from "framer-motion";

const FAQ = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="w-full my-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col justify-center text-black items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
            FAQ
          </h2>
          <p className="text-lg w-full max-w-3xl">
            Find answers to the most common questions about our plots, services,
            and investment process. We aim to provide clear information to help
            you make informed decisions with confidence.
          </p>
        </motion.div>
        <ul className="space-y-4 my-15">
          {faqs.map((faqItem, index) => {
            const isActive = activeId === index;
            return (
              <li
                key={index}
                className="shadow-sm rounded-lg border border-gray-200 p-5 transition-all duration-300 hover:shadow-md"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  <p className="text-lg font-medium text-gray-800 text-black text-left">
                    {faqItem.question}
                  </p>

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

                {activeId === index && (
                  <p className="mt-3 leading-relaxed border-t border-gray-300 pt-4 text-black text-left">
                    {faqItem.answer}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
