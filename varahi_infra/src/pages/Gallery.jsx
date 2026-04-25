import { motion } from "framer-motion";
import GalleryGrid from "../components/GalleryGrid";
import SnapshotsGrid from "../components/SnapshotsGrid";
import ShortBanner from "../components/layout/ShortBanner";
import ProjectGallery from "../components/ProjectGallery";

const images = [
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321432/IMG_1236_duv2lq.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321432/IMG_1239_ocbw1r.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321427/IMG_1219_eu4q9m.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321431/IMG_1237_bupnxa.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321426/IMG_1218_bvcak3.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1764321431/IMG_1234_suwanu.jpg",
];

const sectionHeading = {
  title: "Gallery",
  content:
    "Explore our collection of project highlights, site developments, and customer experiences at Varahi Infra Townships.",
};

const Gallery = () => {
  return (
    <>
      <ShortBanner sectionHeadingInfo={sectionHeading} />
      <motion.section
        className="text-white mb-6 flex flex-col justify-center items-center mt-15"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="flex flex-col justify-center items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-2xl leading-tight text-black">
            Best Properties
          </h2>
          <p className="text-lg text-gray-800">
            Explore diverse project opportunities across multiple domains.
          </p>
        </motion.div>
        <GalleryGrid />
      </motion.section>
      <motion.section
        className="text-white mb-6 flex flex-col justify-center items-center "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="flex flex-col justify-center items-center gap-2 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl w-full max-w-2xl leading-tight text-black">
            Moments of Leadership and Trust
          </h2>
          <p className="text-lg text-gray-800">
            A glimpse into our director’s interactions with clients, partners,
            and the dedicated team shaping Varahi Infra’s success.
          </p>
        </motion.div>
        <SnapshotsGrid />
        <ProjectGallery images={images} />
      </motion.section>
    </>
  );
};

export default Gallery;
