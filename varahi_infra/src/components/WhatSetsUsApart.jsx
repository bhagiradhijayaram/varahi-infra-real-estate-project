import React from "react";
import { motion } from "framer-motion";
import { MdCheckCircle } from "react-icons/md";

const WhatSetsUsApart = () => {
  const features = [
    {
      title: "Customized Solutions",
      description:
        "Every client is unique, and we believe in offering personalized real estate services that cater to their specific needs. From property evaluation to the final transaction, we ensure that our solutions align with each client’s goals and expectations.",
    },
    {
      title: "Expertise",
      description:
        "Our team of experienced consultants brings years of knowledge and dedication to every project. We are passionate about real estate and work tirelessly to provide the best solutions for our clients.",
    },
    {
      title: "Market Insights",
      description:
        "Our Modal Dataset training service helps you jumpstart creativity, boost precision, and accelerate algorithm performance. Get a training data advantage for yourself.",
    },
    {
      title: "Comprehensive Services",
      description:
        "We offer a full spectrum of real estate services, from property evaluation and marketing to negotiation and closing. Our comprehensive approach ensures a smooth experience at every stage of the real estate process.",
    },
    {
      title: "Client Satisfaction",
      description:
        "Explore a wealth of well compiled information that will enhance your research and insights. Use it as a springboard for further study and creative thought.",
    },
    {
      title: "Integrity and Transparency",
      description:
        "Create a portfolio that highlights your background, abilities, and achievements. Raise your professional profile and get more favorable chances.",
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gray-50">
      {/* Heading & Description */}
      <motion.div
        className="w-full max-w-[1350px] mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-gray-800">What Sets Us Apart</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          At Varahi Infra Townships, we focus on creating thoughtfully planned
          open plots and townships that deliver long-term value. Our commitment
          to quality, transparency, and customer satisfaction ensures that every
          project is not just an investment, but a foundation for a thriving
          community.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1350px] mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3">
              <MdCheckCircle className="text-green-500 text-3xl" />
              <h3 className="text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>
            </div>
            <p className="text-gray-600 text-base">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhatSetsUsApart;
