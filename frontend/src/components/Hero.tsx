import lotusImage from "../assets/lotus_hero.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex h-screen w-3/4"
    >
      {/* LEFT */}
      <div className="relative flex w-1/2 flex-col items-center justify-center overflow-">
        <h1 className="absolute top-[100px] z-[100] text-shadow-[0px_10px_15px_#310a08] font-abril text-8xl leading-none text-lotus-pink">
          LOTUS
        </h1>
        <div className="relative mt-6 h-[434px] w-[360px]">

          <div
            className="
              absolute
              top-[-10px]
              left-[10px]
              h-[450px]
              w-[360px]
              bg-lotus-pink
              rounded-[0px_0px_0px_180px]
              shadow-[0px_25px_30px_15px_#57150d]
            "
          />

          <img
            src={lotusImage}
            alt="Lotus Beauty Parlour"
            className="
              relative
              z-10
              left-[20px]
              h-[430px]
              w-[340px]
              object-cover
              rounded-[0px_0px_180px_180px]
              shadow-[0px_25px_30px_15px_#57150d]
              transition-all
              duration-500
              hover:rounded-[180px_0px_180px_0px]
            "
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex w-1/2 flex-col justify-center px-16">
        <p className="max-w-xl font-playfair text-2xl leading-snug text-lotus-pink flex text-center">
          Step into a world of pampering and relaxation with LOTUS Beauty
          salon, where our stylist is committed to make you look and feel
          your absolute best.
        </p>

        <button className="text-lotus-pink border-1 border-lotus-pink rounded-[50%] text-3xl font-bold p-6 mt-10 transition-all duration-500  cursor-pointer hover:text-shadow-[0_0_5px_#ffffff,0_0_15px_#ffffff,0_0_30px_#f4cbcb] ">
          MAKE ME GLOW
        </button>
      </div>
    </section>
  );
};

export default Hero;