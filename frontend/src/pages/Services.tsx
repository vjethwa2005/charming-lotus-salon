const Services = () => {
  const serviceImgStyle ="flex-row items-center justify-center h-[250px] w-[250px] bg-lotus-pink rounded-full shadow-lotus";
  return (
    <section id="services">
      <div className="relative h-screen">
        <h1 className="absolute top-[100px] left-[100px] text-7xl text-lotus-pink text-shadow-lotus font-abril">OUR SERVICES</h1>
        <div className="absolute left-[100px] top-[300px] flex gap-10 h-1/2 w-auto">
          <div className={serviceImgStyle}></div>
          <div className={serviceImgStyle}></div>
          <div className={serviceImgStyle}></div>
          <div className={serviceImgStyle}></div>
        </div>
        <div className="relative top-[550px] left-[150px] flex items-center justify-flex-start w-[65%] h-[10%]">
          <p className="absolute text-lotus-pink text-2xl left-[50px]">HAIR</p>
          <p className="absolute text-lotus-pink text-2xl left-[300px]">MANICURE</p>
          <p className="absolute text-lotus-pink text-2xl  left-[600px]">PEDICURE</p>
          <p className="absolute text-lotus-pink text-2xl left-[900px]">MAKEUP</p>
          
        </div>
      </div>
    </section>
  );
};

export default Services;