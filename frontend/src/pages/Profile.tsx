
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type User = {
  name?: string;
  email?: string;
};

const Profile = () => {
  const navigate = useNavigate();

  const savedUser = localStorage.getItem("user");

  let user: User = {};

  try {
    user =
      savedUser && savedUser !== "undefined"
        ? (JSON.parse(savedUser) as User)
        : {};
  } catch (error) {
    console.error("Invalid user data:", error);
    localStorage.removeItem("user");
  }

  const handleLogout = async () => {
    try {
      await fetch("https://charming-lotus-salon.onrender.com/api/user/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("user");
      toast.success("Logged out successfully!");
      navigate("/login");
    }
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
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <Toaster />

      <section className="relative min-h-screen w-full px-4 py-10 sm:px-10 sm:py-16 lg:px-16">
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
              ease: "easeInOut" as const,
            }}
            className="absolute -left-20 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/50 blur-[100px]"
          />
        </div>

        <motion.div
          initial="initial"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="relative z-10 mx-auto max-w-4xl"
        >
          {/* Heading */}
          <motion.h1
            variants={item}
            className="font-abril text-3xl text-lotus-pink sm:text-5xl lg:text-6xl"
          >
            MY PROFILE
          </motion.h1>

          {/* Profile details */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4 sm:mt-10 sm:p-8">
            <div className="flex items-center gap-4 sm:gap-5">
              <motion.div
                variants={item}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lotus-pink text-lotus-dark sm:h-16 sm:w-16"
              >
                <span className="font-abril text-2xl sm:text-3xl">L</span>
              </motion.div>

              <motion.div variants={item} className="min-w-0">
                <h2 className="break-words font-playfair text-xl text-lotus-pink sm:text-2xl">
                  {user.name || "My Account"}
                </h2>
                <p className="mt-1 text-xs text-lotus-light/60 sm:text-sm">
                  Lotus Beauty Parlour Member
                </p>
              </motion.div>
            </div>

            <div className="my-5 border-t border-white/10 sm:my-7" />

            <h3 className="text-base font-semibold text-lotus-light sm:text-lg">
              Account Information
            </h3>

            <p className="mt-2 break-all text-sm text-lotus-light/70 sm:text-base">
              {user.email}
            </p>
          </div>

          {/* Account actions */}
          <motion.div
            variants={item}
            className="mt-4 space-y-3 sm:mt-6 sm:space-y-4"
          >
            <button
              onClick={() => navigate("/appointments")}
              className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10 sm:p-5"
            >
              <div>
                <h3 className="text-base text-lotus-pink sm:text-lg">
                  My Appointments
                </h3>
                <p className="mt-1 text-xs text-lotus-light/60 sm:text-sm">
                  View your bookings and their status
                </p>
              </div>

              <span className="ml-3 text-xl text-lotus-pink">→</span>
            </button>

            <motion.button
              variants={item}
              onClick={() => navigate("/appointments/book")}
              className="w-full rounded-full bg-lotus-pink px-6 py-3 text-sm font-playfair text-lotus-dark transition hover:bg-lotus-light sm:py-4 sm:text-base"
            >
              Book a New Appointment
            </motion.button>

            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-lotus-pink/30 px-6 py-3 text-sm font-playfair text-lotus-pink transition hover:bg-lotus-pink/10 sm:py-4 sm:text-base"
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
