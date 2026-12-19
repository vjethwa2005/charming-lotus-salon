
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type Appointment = {
  _id: string;
  date: string;
  time: string;
  status: string;
  paymentStatus: string;
  notes?: string;
  services: {
    _id: string;
    name: string;
    price: number;
    duration: number;
  }[];
};

const MyAppointments = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      toast.error("Please log in to view your appointments.");
      navigate("/login");
      return;
    }

    const getAppointments = async () => {
      try {
        const response = await fetch("https://charming-lotus-salon.onrender.com/api/appointments", {
          method: "GET",
          credentials: "include",
        });

        if (response.status === 401) {
          localStorage.removeItem("user");
          toast.error("Session expired. Please log in again.");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch appointments");
        }

        const data = await response.json();
        setAppointments(data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
        toast.error("Couldn't load appointments. Please try again later!");
      } finally {
        setLoading(false);
      }
    };

    getAppointments();
  }, [navigate]);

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

      <div className="mx-auto mt-10 w-full max-w-5xl space-y-8 px-4 py-8 sm:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 25, 0],
              y: [0, -20, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut" as const,
            }}
            className="absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-orange-500/60 blur-[120px]"
          />
        </div>

        <h1 className="font-abril text-3xl text-lotus-pink">
          My Appointments
        </h1>

        {loading ? (
          <p className="text-lotus-light">Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <div className="space-y-4">
            <p className="text-lotus-light">
              You don't have any appointments yet.
            </p>
            <button
              onClick={() => navigate("/appointments/book")}
              className="rounded-lg bg-lotus-pink px-5 py-3 text-lotus-dark transition hover:opacity-90"
            >
              Book an Appointment
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {appointments.map((appointment) => (
              <motion.div
                initial="initial"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={container}
                key={appointment._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                {/* Header: Date, time and status */}
                <motion.div
                  variants={item}
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <motion.div
                      variants={item}
                      className="rounded-full border border-lotus-pink/30 bg-lotus-pink/10 px-4 py-2 text-sm text-lotus-pink"
                    >
                      <span className="mr-2">DATE</span>
                      {appointment.date}
                    </motion.div>

                    <motion.div
                      variants={item}
                      className="rounded-full border border-lotus-pink/30 bg-lotus-pink/10 px-4 py-2 text-sm text-lotus-pink"
                    >
                      <span className="mr-2">TIME</span>
                      {appointment.time}
                    </motion.div>
                  </div>

                  <motion.span
                    variants={item}
                    className="rounded-full bg-lotus-pink px-4 py-2 text-sm capitalize text-lotus-dark"
                  >
                    {appointment.status}
                  </motion.span>
                </motion.div>

                {/* Services section */}
                <motion.div
                  variants={item}
                  className="space-y-5 px-5 py-6 sm:px-7"
                >
                  <h2 className="font-abril text-2xl tracking-wide text-lotus-pink sm:text-3xl">
                    SERVICES
                  </h2>

                  {appointment.services?.length ? (
                    <div className="divide-y divide-white/10">
                      {appointment.services.map((service) => (
                        <div
                          key={service._id}
                          className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                        >
                          <div className="space-y-1">
                            <h3 className="text-lg font-semibold text-white sm:text-xl">
                              {service.name}
                            </h3>
                            <p className="text-sm text-lotus-light/70">
                              {service.duration} minutes
                            </p>
                          </div>

                          <p className="text-lg font-medium text-lotus-pink">
                            ₹{service.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-lotus-light/70">
                      Service details unavailable
                    </p>
                  )}

                  {/* Footer: Payment and notes */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-widest text-lotus-light/60">
                        Payment
                      </p>
                      <p className="capitalize text-lotus-light">
                        {appointment.paymentStatus}
                      </p>
                    </div>

                    {appointment.notes && (
                      <div className="max-w-full space-y-1 sm:max-w-[60%]">
                        <p className="text-xs uppercase tracking-widest text-lotus-light/60">
                          Your Notes
                        </p>
                        <p className="break-words text-lotus-light">
                          {appointment.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MyAppointments;
