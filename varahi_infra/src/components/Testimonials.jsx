import { motion } from "framer-motion";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import ClientCard from "./cards/ClientCard";
import { useEffect, useState } from "react";
import clientReviews from "../data/clientReviews.json";

const Testimonials = () => {
  const [visibleCards, setVisibleCards] = useState(
    window.innerWidth < 768 ? 1 : 2
  );
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const cards = window.innerWidth < 768 ? 1 : 2;
      setVisibleCards(cards);
      setCurrent(0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getVisibleTestimonials = () => {
    return Array.from({ length: visibleCards }).map((_, i) => {
      const idx = (current + i) % clientReviews.length;
      return clientReviews[idx];
    });
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % clientReviews.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + clientReviews.length) % clientReviews.length
    );
  };
  return (
    <>
      {/* community says section */}
      <section className="section-padding relative text-black my-20">
        <div className="max-w-[1350px] mx-auto px-4">
          <motion.div
            className="text-center mb-12 space-y-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl w-full max-w-xl leading-tight mx-auto font-semibold">
              What Our Clients Say
            </h2>
            <p className="max-w-3xl mx-auto">
              Hear from investors and homeowners who secured their future with
              Varahi Infra’s prime open plots and transparent services.
            </p>
          </motion.div>

          <div className="relative flex items-center">
            <button
              onClick={prevSlide}
              className="hidden md:flex absolute left-0 z-10 top-1/2 transform -translate-y-1/2 bg-[#242424] p-3 rounded-full shadow-md hover:bg-gray-100 hover:text-black"
            >
              <MdKeyboardArrowLeft className="w-6 h-6 text-white hover:text-black" />
            </button>

            <div className="overflow-hidden w-full">
              <motion.div
                className="flex justify-center gap-6 transition-transform duration-500 ease-in-out"
                style={{ width: "100%" }}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.2 },
                  },
                }}
              >
                {getVisibleTestimonials().map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <ClientCard clientReviews={item} />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <button
              onClick={nextSlide}
              className="hidden md:flex absolute right-0 z-10 top-1/2 transform -translate-y-1/2 bg-[#242424] p-3 rounded-full shadow-md hover:bg-gray-100 hover:text-black"
            >
              <MdKeyboardArrowRight className="w-6 h-6 text-white hover:text-black" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
