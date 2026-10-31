
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const savedUser = localStorage.getItem("user");

  const user = savedUser ? JSON.parse(savedUser) : {};

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully!");

    navigate("/login");
  };

  const container = {
  initial: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  initial: {
    opacity: 0,
    y: 10,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

  return (
    <>
      <Toaster />

      <section className="min-h-screen w-full px-6 py-16 sm:px-10 lg:px-16">

        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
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
        className="absolute -left-20 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/50 blur-[100px]"
      />
    </div>

        <motion.div
        initial="initial"
        whileInView="visible"
        viewport={{once:true,amount:0.30}}
        variants={container} 
        className="mx-auto max-w-4xl z-10">
          {/* Heading */}

          <motion.h1
          variants={item}
          className="font-abril text-5xl text-lotus-pink sm:text-6xl z-10">
            MY PROFILE
          </motion.h1>

          {/* Profile details */}
          <div  className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <motion.div variants={item} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-lotus-pink text-lotus-dark">
                <span className="font-abril text-3xl">L</span>
              </motion.div>

              <motion.div variants={item}>
                <h2 className="font-playfair text-2xl text-lotus-pink">
                  {user.name || "My Account"}
                </h2>
                <p className="mt-1 text-sm text-lotus-light/60">
                  Lotus Beauty Parlour Member
                </p>
              </motion.div>
            </div>

            <div className="my-7 border-t border-white/10" />

            <h3 className="text-lg font-semibold text-lotus-light">
              Account Information
            </h3>

            <p className="mt-2 text-lotus-light/70">{user.email}</p>
          </div>

          {/* Account actions */}
          <motion.div variants={item} className="mt-6 space-y-4">
            <button
              onClick={() => navigate("/appointments")}
              className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:bg-white/10"
            >
              <div>
                <h3 className="text-lg text-lotus-pink">
                  My Appointments
                </h3>
                <p className="mt-1 text-sm text-lotus-light/60">
                  View your bookings and their status
                </p>
              </div>

              <span className="text-xl text-lotus-pink">→</span>
            </button>

            <motion.button variants={item}
              onClick={() => navigate("/appointments/book")}
              className="w-full rounded-full bg-lotus-pink px-6 py-4 font-playfair text-lotus-dark transition hover:bg-lotus-light"
            >
              Book a New Appointment
            </motion.button>

            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-lotus-pink/30 px-6 py-4 font-playfair text-lotus-pink transition hover:bg-lotus-pink/10"
            >
              <span>↪</span>
              Log Out
            </button>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default Profile;
