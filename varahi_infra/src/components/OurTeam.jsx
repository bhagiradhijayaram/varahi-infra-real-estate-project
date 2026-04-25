import ourTeam from "../data/ourTeam.json";
import { motion } from "framer-motion";
import TeamCard from "./cards/TeamCard";

const OurTeam = () => {
  return (
    <>
      <section className="mt-15">
        <motion.div
          className="flex flex-col justify-center text-black items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-xl leading-tight font-semibold">
            Meet Our Team
          </h2>
          <p className="text-lg w-full max-w-3xl">
            Our leadership team brings decades of experience in real estate,
            guiding our projects with vision, integrity, and excellence. From
            strategic planning to client relations, our experts ensure every
            venture is built for success.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1350px] mx-auto my-8 px-4 my-15"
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
          {ourTeam.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <TeamCard teamInfo={item} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
};

export default OurTeam;
