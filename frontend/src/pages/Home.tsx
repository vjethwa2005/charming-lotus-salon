import Hero from "../components/Hero";
import About from "./AboutUs";
import Contact from "./ContactUs";
import Services from "./Services";

const Home = () => {
  return <div>
    <Hero />
    <Services/>
    {/* <Appointments/> */}
    <About/>
    <Contact/>
  </div>
};

export default Home;