import { motion } from "framer-motion";
import { MdKeyboardArrowRight } from "react-icons/md";

const Aboutus = () => {
  return (
    <>
      <section className="flex flex-col justify-center items-center px-4 my-20">
        <div className="w-full max-w-[1350px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            className="space-y-6 flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h3 className="tracking-widest text-[#E9A319] font-bold uppercase">
              About Varahi Infra Townships
            </h3>

            <h2 className="text-4xl md:text-5xl font-semibold leading-tight max-w-xl">
              Strategically Planned Plots for a Brighter Future
            </h2>

            <p className="text-base md:text-lg text-gray-700">
              Varahi Infra Townships offers premium open plots in prime
              locations, thoughtfully planned for sustainable growth and
              long-term value. Build your dream home or invest confidently in
              projects designed with quality, transparency, and innovation.
            </p>

            <div className="flex flex-col md:flex-row gap-8 mt-4">
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <h4 className="font-semibold text-lg">Our Mission</h4>
                <p className="text-gray-700">
                  To develop premium residential and commercial spaces that
                  combine modern design, strategic locations, and lasting value
                  for our clients.
                </p>
              </motion.div>

              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <h4 className="font-semibold text-lg">Our Vision</h4>
                <p className="text-gray-700">
                  To be a leading real estate developer known for transparency,
                  quality, and innovative projects that create thriving
                  communities.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Image Section */}
          <motion.div
            className="relative flex-1 flex justify-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <img
              src="https://varahiinfra.co.in/wp-content/uploads/2025/09/3-min-2.jpg"
              alt="Varahi Infra Plot"
              className="relative z-10 rounded-xl w-full max-w-[550px] h-auto object-cover shadow-xl"
            />

            <img
              src="https://res.cloudinary.com/dasvdkncm/image/upload/v1761188574/road-with-trees-around_1_cprjm8.jpg"
              alt="Neighborhood View"
              className="absolute -bottom-10 -left-6 md:-left-10 lg:-left-12 rounded-xl w-40 md:w-52 h-auto object-cover shadow-md border-4 border-white z-20"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Aboutus;
