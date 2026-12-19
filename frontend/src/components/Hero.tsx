
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import lotusImage from "../assets/lotus_hero.jpeg";

const Hero = () => {
  const container = {
    initial: {},
    visible: {
      transition: {
        staggerChildren: 0.5,
      },
    },
  };

  const item = {
    initial: {
      opacity: 0,
      y: 5,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden px-5 pt-24 pb-16 sm:px-8 lg:mt-[-40px] lg:flex-row lg:gap-8 lg:overflow-visible lg:px-8 lg:py-0"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 45, 0],
            y: [0, -45, 0],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
          className="absolute -left-20 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/80 blur-[100px]"
        />
      </div>

      {/* LEFT - Image */}
      <div className="relative z-10 flex shrink-0 flex-col items-center justify-center">
        <div className="relative mt-4 h-[300px] w-[250px] sm:h-[400px] sm:w-[320px] lg:h-[434px] lg:w-[360px]">
          <motion.img
            src={lotusImage}
            alt="Lotus Beauty Parlour"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" as const, }}
            className="relative z-10 h-full w-full rounded-[0px_0px_180px_180px] object-cover lg:h-[430px] lg:w-[340px]"
          />
        </div>
      </div>

      {/* RIGHT - Content */}
      <motion.div
        variants={container}
        initial="initial"
        animate="visible"
        transition={{ delay: 1 }}
        className="relative z-10 flex w-full flex-col justify-center px-2 text-center sm:px-6 lg:w-auto lg:px-16 lg:text-left"
      >
        <motion.h1
          variants={item}
          className="text-4xl font-normal leading-tight text-lotus-light sm:text-5xl md:text-6xl lg:whitespace-nowrap lg:text-8xl"
        >
          YOUR BEAUTY
        </motion.h1>

        <motion.h1
          variants={item}
          className="mb-2 text-4xl font-normal leading-tight text-lotus-pink/75 sm:text-5xl md:text-6xl lg:whitespace-nowrap lg:text-8xl"
        >
          OUR ARTISTRY.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto flex text-center font-playfair text-base font-extralight leading-snug text-lotus-brown sm:text-lg md:text-xl lg:mx-0"
        >
          Step into a world of pampering and relaxation with Lotus salon.
        </motion.p>

        <Link
          to="/appointments/book"
          className="mt-8 flex justify-center lg:mt-0 lg:block"
        >
          <motion.button
            variants={item}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="mx-0 mt-0 cursor-pointer whitespace-nowrap rounded-[50%] border-1 border-lotus-pink p-4 text-xl font-bold text-lotus-pink transition-all duration-500 hover:text-shadow-[0_0_5px_#ffffff,0_0_15px_#ffffff,0_0_30px_#f4cbcb] sm:p-5 sm:text-2xl lg:mx-40 lg:mt-10 lg:p-6 lg:text-3xl"
          >
            MAKE ME GLOW
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
