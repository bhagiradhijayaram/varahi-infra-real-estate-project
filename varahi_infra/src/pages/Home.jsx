import { motion } from "framer-motion";
import CountUp from "react-countup";
import PropertyCard from "../components/cards/PropertyCard";
import Carousel from "../components/Carousel";
import Accordion from "../components/Accordion";
import Testimonials from "../components/Testimonials";
import PropertyTypeCard from "../components/cards/PropertyTypeCard";
import YouTube from "../components/Youtube";

import propertyTypes from "../data/propertyTypes.json";
import plotTypes from "../data/plotTypes.json";
import BannerCarousel from "../components/BannerCarousel";

const stats = [
  { end: 500, label: "plots sold" },
  { end: 150, label: "acres developed" },
  { end: 15, label: "township projects completed" },
];

const Home = () => {
  return (
    <>
      <BannerCarousel />
      <section className="my-20">
        <motion.div
          className="flex flex-col justify-center text-black items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
            Plot Types
          </h2>
          <p className="text-lg w-full max-w-3xl">
            Explore a variety of open plots suited for residential, commercial,
            and investment purposes. Each plot is legally approved,
            strategically located, and planned for sustainable growth.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1  md:grid-cols-3 gap-6 max-w-[1350px] mx-auto my-8 px-4 my-15"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {propertyTypes.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <PropertyTypeCard propertiesInfo={item} />
            </motion.div>
          ))}
        </motion.div>
      </section>
      {/* features section */}
      <section className="bg-[rgb(244,243,238)] px-4 pt-10 pb-5 my-20">
        <div className="w-full max-w-[1350px] mx-auto">
          <motion.div
            className="flex flex-col lg:flex-row justify-between items-start gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl text-black font-semibold max-w-xl leading-tight">
              Invest in Your Future with Varahi Infra
            </h2>
            <div className="flex flex-col gap-4 max-w-3xl">
              <p className="text-gray-800">
                Invest in your future with Varahi Infra — where every plot is
                planned for long-term value, growth, and peace of mind. Our
                transparent process, prime locations, and legally approved
                layouts make owning land simple and secure.
              </p>
            </div>
          </motion.div>
          <div className="hidden xl:block">
            <Carousel />
          </div>
          <div className="block xl:hidden">
            <Accordion />
          </div>
        </div>
      </section>
      <motion.section
        className="text-white "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="flex flex-col justify-center text-black items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
            Premium Open Plots for Your Future
          </h2>
          <p className="text-lg w-full max-w-3xl">
            Explore strategically located open plots designed for investment,
            building your dream home, or starting a new venture. Varahi Infra
            ensures legally approved layouts, modern infrastructure, and
            transparent dealings.
          </p>
          <button className="flex items-center bg-blue-600 text-white gap-2 px-4 py-2 border border-gray-400/40 rounded-md mt-4">
            View Available Plots
          </button>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1350px] mx-auto my-8 px-4 my-15"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {plotTypes.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <PropertyCard propertiesInfo={item} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
      <section className="bg-black px-4 py-10 my-20">
        <div>
          <motion.div
            className="flex flex-col justify-center text-white items-center gap-2 text-center px-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
              Meet the Team Behind Varahi Infra
            </h2>
            <p className="text-lg w-full max-w-3xl">
              Our dedicated team of real estate experts understands the
              importance of transparent deals, prime locations, and future-ready
              plots. We work tirelessly to make your investment journey smooth,
              secure, and rewarding.
            </p>
            <button className="flex items-center bg-blue-600 text-white gap-2 px-4 py-2 border border-gray-400/40 rounded-md mt-4">
              Learn More
            </button>
          </motion.div>
        </div>
        <section className="flex flex-col justify-center items-center my-20 px-4">
          <div className="w-full max-w-[1350px] flex flex-col lg:flex-row gap-12 md:gap-18 items-center">
            <motion.div
              className="text-white space-y-4 flex-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h3 className="text-[#EDDC88] tracking-widest">Mission</h3>
              <h2 className="text-4xl md:text-5xl max-w-xl leading-tight">
                Open plots designed for your future growth.
              </h2>
              <p className="text-base md:text-lg">
                We’re not just land sellers — we’re your partners in building
                sustainable communities and securing smart investments. Our
                plots are approved, well-planned, and ready for your vision.
              </p>

              <motion.div
                className="flex gap-4 mt-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <a
                  href="#"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-all duration-300"
                >
                  Learn more
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="flex-1 w-full"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="text-white">
                {stats.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-8 border-b border-white/20"
                  >
                    <h3 className="text-[#F4F754] text-5xl md:text-6xl font-semibold">
                      <CountUp end={item.end} duration={1.5} />+
                    </h3>
                    <p className="text-base md:text-lg">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </section>
      <Testimonials />
      <YouTube />
    </>
  );
};

export default Home;
