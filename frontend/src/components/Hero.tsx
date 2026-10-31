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
      ease: "easeOut",
    },
  },
};
  return (
    <section
      id="home"
      className=" relative isolate flex min-h-screen items-center justify-center gap-8 px-8 mt-[-40px] overflow-x-hidden">
      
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
          ease: "easeInOut",
        }}
        className="absolute -left-20 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/80 blur-[100px]"
      />
    </div>
      <div className="flex flex-col justify-center items-center overflow-hidden">
        <div className="relative mt-6 h-[434px] w-[360px]">

         <motion.img
            src={lotusImage}
            alt="Lotus Beauty Parlour"
            initial={{ opacity: 0,filter:"blur(10px)"  }}
            animate={{ opacity: 1, filter:"blur(0px)"}}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="relative z-10 h-[430px] w-[340px] object-cover rounded-[0px_0px_180px_180px]"
          />
        </div>
      </div>

      {/* RIGHT */}
      <motion.div
      variants={container}
      initial="initial"
      animate="visible"
      transition={{ delay:1}}
      className="flex flex-col justify-center px-16">
        <motion.h1 variants={item} className="text-8xl font-normal text-lotus-brown">YOUR BEAUTY</motion.h1>
        <motion.h1 variants={item} className="text-8xl text-lotus-pink/80 font-normal mb-2">OUR ARTISTRY.</motion.h1>
        <motion.p variants={item} className="mx-auto font-playfair font-extralight text-xl leading-snug text-lotus-brown flex text-center">
          Step into a world of pampering and relaxation with Lotus salon.
        </motion.p>

        <Link to="/appointments"> 
          <motion.button
          variants={item}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.25 }}
          className="mx-40 text-lotus-pink border-1 border-lotus-pink rounded-[50%] text-3xl font-bold p-6 mt-10 transition-all duration-500  cursor-pointer hover:text-shadow-[0_0_5px_#ffffff,0_0_15px_#ffffff,0_0_30px_#f4cbcb] ">
            MAKE ME GLOW
          </motion.button>
          </Link>
      </motion.div>
    </section>
  );
};

export default Hero;