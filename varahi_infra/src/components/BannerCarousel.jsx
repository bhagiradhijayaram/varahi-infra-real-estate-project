import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  {
    mobileView:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440242/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_dfngks.jpg",
    tablet:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440782/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_gm21o3.jpg",
    desktop:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762148748/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0.jpg",
    title: "Find Your Ideal Open Plot Today",
    description:
      "Explore premium open plots in prime locations — perfect for your dream home or smart investment.",
  },
  {
    mobileView:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440242/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_dfngks.jpg",
    tablet:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440782/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_gm21o3.jpg",
    desktop:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762148748/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0.jpg",
    title: "Build Your Future With Confidence",
    description:
      "Invest in layouts designed for modern living and long-term growth.",
  },
  {
    mobileView:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440242/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_dfngks.jpg",
    tablet:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440782/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_gm21o3.jpg",
    desktop:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762148748/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0.jpg",
    title: "Experience Premium Living",
    description:
      "Varahi Infratownships offers secure, sustainable, and connected communities.",
  },
  {
    mobileView:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440242/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_dfngks.jpg",
    tablet:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762440782/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0_gm21o3.jpg",
    desktop:
      "https://res.cloudinary.com/dasvdkncm/image/upload/v1762148748/WhatsApp_Image_2025-11-03_at_10.55.53_953e8e10_cripx0.jpg",
    title: "Your Vision, Our Commitment",
    description:
      "We create spaces that inspire trust, comfort, and growth for generations to come.",
  },
];

const BannerCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [index]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section className="relative w-full h-[100vh] overflow-hidden shadow-lg bg-gray-900">
      <motion.div
        key={index}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <picture>
          {/* Mobile (up to 767px) */}
          <source
            media="(max-width: 767px)"
            srcSet={images[index].mobileView}
          />

          {/* Tablet (768px – 1023px) */}
          <source
            media="(min-width: 864px) and (max-width: 1023px)"
            srcSet={images[index].tablet}
          />

          {/* Desktop (1024px and up) */}
          <source media="(min-width: 1024px)" srcSet={images[index].desktop} />

          {/* Fallback image */}
          <img
            src={images[index].desktop}
            alt={`Slide ${index}`}
            className="w-full h-full object-cover"
          />
        </picture>

        {/* Overlay (static, no flicker) */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-20">
        <motion.h2
          key={index + "-text"}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-semibold drop-shadow-md"
        >
          {images[index].title}
        </motion.h2>
        <motion.p
          key={index + "-desc"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl"
        >
          {images[index].description}
        </motion.p>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-6 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-30 transition-all"
      >
        <FaChevronLeft className="text-2xl" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-6 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-30 transition-all"
      >
        <FaChevronRight className="text-2xl" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {images.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-white scale-110" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default BannerCarousel;
