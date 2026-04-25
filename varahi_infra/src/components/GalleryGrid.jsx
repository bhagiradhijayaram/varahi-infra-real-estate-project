import images from "../data/images.json";
import { motion } from "framer-motion";

const GalleryGrid = () => {
  if (!images || images.length === 0) return null;

  const [firstImage, ...remainingImages] = images;

  const fadeInUp = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full max-w-[1350px] mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:w-1/2 h-auto"
        >
          <div
            key={firstImage.id}
            className="relative bg-cover bg-center overflow-hidden h-134 flex items-end justify-end rounded"
            style={{ backgroundImage: `url(${firstImage.image})` }}
          >
            <div className="relative p-6 text-white z-10">
              <h3 className="text-2xl font-semibold">{firstImage.title}</h3>
              <p className="text-sm mt-2">{firstImage.description}</p>
            </div>
          </div>
        </motion.div>
        <div className="lg:w-1/2 flex flex-col gap-4 sm:gap-6">
          {remainingImages[0] && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              key={remainingImages[0].id}
              className="relative bg-cover bg-center rounded overflow-hidden h-64 flex items-center justify-center"
              style={{ backgroundImage: `url(${remainingImages[0].image})` }}
            ></motion.div>
          )}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {remainingImages.slice(1, 3).map((category) => (
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                key={category.id}
                className="relative bg-cover bg-center rounded overflow-hidden h-50 sm:h-64 flex items-center justify-center"
                style={{ backgroundImage: `url(${category.image})` }}
              ></motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;
