import { motion } from "framer-motion";
import features from "../data/features.json";
import FeatureCard from "../components/cards/FeatureCard";
import Aboutus from "../components/Aboutus";
import OurTeam from "../components/OurTeam";
import WhatSetsUsApart from "../components/WhatSetsUsApart";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import ShortBanner from "../components/layout/ShortBanner";

const sectionHeading = {
  title: "About Us",
  content:
    "Discover the story of Varahi Infra Townships — our vision, values, and commitment to creating exceptional real estate opportunities.",
};
const About = () => {
  return (
    <>
      <ShortBanner sectionHeadingInfo={sectionHeading} />
      <Aboutus />
      <section className="bg-[rgb(244,243,238)] px-4 py-10">
        <motion.div
          className="flex flex-col justify-center text-black items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
            Why Choose Varahi Infra Townships?
          </h2>
          <p className="text-lg w-full max-w-3xl">
            Varahi Infra Townships offers well-planned open plots in prime
            locations with clear titles, quality infrastructure, and transparent
            dealings for a secure investment.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-[1350px] mx-auto my-8 mt-15"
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
          {features.map((item, index) => {
            const isLastColumn = (index + 1) % 3 === 0;
            const totalRows = Math.ceil(features.length / 3);
            const currentRow = Math.floor(index / 3) + 1;
            const isLastRow = currentRow === totalRows;

            return (
              <motion.div
                key={item.id}
                className={`
          ${!isLastRow ? "border-b-2 border-dashed border-gray-400" : ""}
          ${!isLastColumn ? "border-r-2 border-dashed border-gray-400" : ""}
        `}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <FeatureCard featuresInfo={item} />
              </motion.div>
            );
          })}
        </motion.div>
      </section>
      <OurTeam />
      <WhatSetsUsApart />
      <Testimonials />
      <FAQ />
    </>
  );
};

export default About;
