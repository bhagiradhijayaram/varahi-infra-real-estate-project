import { motion } from "framer-motion";

const ShortBanner = ({ sectionHeadingInfo }) => {
  const { title, content } = sectionHeadingInfo;
  return (
    <>
      <section
        className="relative mt-18 h-[50vh] flex flex-col justify-end items-center px-4 "
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dasvdkncm/image/upload/v1762149538/WhatsApp_Image_2025-11-03_at_10.55.53_9a3397e4_qlqhq0.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 bg-opacity-50"></div>
        <motion.div
          className="relative w-full max-w-[1350px] space-y-3 pb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-5xl font-semibold text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="text-lg text-gray-200 leading-relaxed w-full max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {content}
          </motion.p>
        </motion.div>
      </section>
    </>
  );
};
export default ShortBanner;
