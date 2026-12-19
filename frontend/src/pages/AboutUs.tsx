
import { motion } from "framer-motion";

const About = () => {
  const aboutUsData = {
    title: "ABOUT US",
    subtitle: "Where Beauty Meets Elegance",
    description:
      "At Lotus Beauty Parlour, we believe every individual deserves to feel beautiful and confident. Our salon offers a relaxing escape where beauty, care, and comfort come together.",
    experience:
      "With years of experience in the beauty industry, our team is dedicated to providing personalized treatments that enhance your natural beauty.",
    services:
      "From stylish haircuts and vibrant hair colours to rejuvenating facials, manicures, pedicures, and flawless makeup, we offer services tailored to your unique needs.",
    closing:
      "Step into Lotus Beauty Parlour and experience the perfect blend of luxury, care, and confidence. Your beauty, our passion.",
  };

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0.5,
      scale: 0.9,
      y: 35,
      filter: "blur(15px)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="about" className="w-full">
      <div className="flex min-h-screen w-full items-center justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="w-full max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 35, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              ease: "easeOut" as const,
            }}
            className="font-abril text-5xl text-lotus-pink text-shadow-lotus sm:text-6xl lg:text-7xl"
          >
            {aboutUsData.title}
          </motion.h1>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.30 }}
            variants={container}
            className="mt-8 space-y-5"
          >
            <motion.h2
              variants={item}
              className="text-2xl text-lotus-pink sm:text-3xl"
            >
              {aboutUsData.subtitle}
            </motion.h2>

            <motion.p
              variants={item}
              className="text-lg leading-relaxed text-lotus-light sm:text-xl"
            >
              {aboutUsData.description}
            </motion.p>

            <motion.p
              variants={item}
              className="text-lg leading-relaxed text-lotus-light sm:text-xl"
            >
              {aboutUsData.experience}
            </motion.p>

            <motion.p
              variants={item}
              className="text-lg leading-relaxed text-lotus-light sm:text-xl"
            >
              {aboutUsData.services}
            </motion.p>

            <motion.p
              variants={item}
              className="border-l-2 border-lotus-pink pl-5 text-lg italic leading-relaxed text-lotus-pink sm:text-xl"
            >
              {aboutUsData.closing}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
