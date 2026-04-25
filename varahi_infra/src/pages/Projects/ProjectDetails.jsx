import { useParams } from "react-router-dom";
import { projects } from "./projectsData";
import { motion } from "framer-motion";
import ProjectOverview from "../../components/ProjectOverview";
import ProjectAmenities from "../../components/ProjectAmenities";
import LocationHighlights from "../../components/LocationHighlights";
import ProjectGallery from "../../components/ProjectGallery";

const images = [
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1762164653/modern-blocks-apartment-formwork-construction_1_epikml.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1762165059/cctv-solutions-for-homes_ncu3nc.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1762165291/peace-freedom-welcome_1_voayhc.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1762166589/fire-hydrant-use-structure-fire_1_eavghf.jpg",
  "https://res.cloudinary.com/dasvdkncm/image/upload/v1762165990/family-with-little-son-playing-playground_1_nirowt.jpg",
];

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <h2 className="text-center mt-20 text-2xl">Project Not Found</h2>;
  }

  return (
    <>
      <section
        className="relative mt-19 h-[50vh] flex flex-col justify-center items-center px-4"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dasvdkncm/image/upload/v1761291125/product_x69loq.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50 bg-opacity-50"></div>
        <motion.div
          className="relative w-full max-w-[1350px] space-y-3"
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
            {project.title}
          </motion.h1>

          <motion.p
            className="text-lg text-gray-200 leading-relaxed w-full max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Get in touch with Varahi Infra Townships — we’re here to help you
            find your ideal investment.
          </motion.p>
        </motion.div>
      </section>
      <section className="w-full max-w-[1350px] mx-auto px-4 mt-15 overflow-hidden">
        {/* Heading Animation */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Project Overview
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed text-center mx-auto">
            {project.description}
          </p>
        </motion.div>
        <ProjectOverview aboutProjectInfo={project.aboutProject} />
      </section>
      <section className="w-full max-w-[1350px] mx-auto px-4 mt-15">
        <motion.div
          className="aspect-w-16 aspect-h-9"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <video
            src={project.videoUrl}
            controls
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-[100vh] object-cover"
          />
        </motion.div>
      </section>
      <LocationHighlights locationHighlightsInfo={project.highlights} />
      <ProjectAmenities />
      <ProjectGallery images={images} />
      <section className="h-[50vh] flex flex-col justify-end items-center pb-6 bg-[url('https://res.cloudinary.com/dasvdkncm/image/upload/v1762149538/WhatsApp_Image_2025-11-03_at_10.55.53_9a3397e4_qlqhq0.jpg')] bg-cover bg-center">
        <a
          className="border border-gray-200 p-2 rounded text-white"
          href={project.brochureLink}
          target="_blank"
        >
          Download Project Brochure Pdf
        </a>
      </section>
    </>
  );
};

export default ProjectDetails;
