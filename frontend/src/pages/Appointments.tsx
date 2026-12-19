import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type Service = {
  _id: string;
  name: string;
  price: number;
  duration: number;
};

type AppointmentDraft = {
  serviceIds: string[];
  date: string;
  time: string;
  notes: string;
};

const Appointments = () => {
  const navigate = useNavigate();

  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const [loadingServices, setLoadingServices] = useState(true);
  const [booking, setBooking] = useState(false);

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState("");

  const restoredAppointment = useRef(false);
  const pendingTime = useRef("");

  const totalCost = selectedServices.reduce(
    (total, service) => total + service.price,
    0
  );

  const totalMinutes = selectedServices.reduce(
    (total, service) => total + service.duration,
    0
  );

  const selectedServiceIds = selectedServices
    .map((service) => service._id)
    .join(",");

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  // Fetch services.
  useEffect(() => {
    const getServices = async () => {
      try {
        const response = await fetch(
          "https://charming-lotus-salon.onrender.com/api/services"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }

        const data = await response.json();
        setServices(data);
      } catch (error) {
        console.error("Error fetching services:", error);
        toast.error("Couldn't load services. Please try again.");
      } finally {
        setLoadingServices(false);
      }
    };

    getServices();
  }, []);

  // Restore appointment details after returning from login.
  useEffect(() => {
    if (loadingServices || restoredAppointment.current) return;

    const savedAppointment = sessionStorage.getItem("pendingAppointment");

    if (!savedAppointment) return;

    try {
      const draft: AppointmentDraft = JSON.parse(savedAppointment);

      const restoredServices = services.filter((service) =>
        draft.serviceIds.includes(service._id)
      );

      setSelectedServices(restoredServices);
      setDate(draft.date || "");
      setNotes(draft.notes || "");

      pendingTime.current = draft.time || "";
      restoredAppointment.current = true;

      if (restoredServices.length !== draft.serviceIds.length) {
        toast.error("Some previously selected services are no longer available.");
      }
    } catch (error) {
      console.error("Could not restore appointment:", error);
      sessionStorage.removeItem("pendingAppointment");
    }
  }, [loadingServices, services]);

  // Fetch available appointment times whenever date or services change.
  useEffect(() => {
    setAvailableSlots([]);
    setSlotError("");

    if (!date || !selectedServiceIds) {
      setTime("");
      setLoadingSlots(false);
      return;
    }

    const controller = new AbortController();

    const getAvailableSlots = async () => {
      try {
        setLoadingSlots(true);
        setTime("");

        const response = await fetch(
          `https://charming-lotus-salon.onrender.com/api/appointments/availability?date=${encodeURIComponent(
            date
          )}&services=${encodeURIComponent(selectedServiceIds)}`,
          {
            signal: controller.signal,
          }
        );

        const data: {
          availableSlots?: string[];
          message?: string;
        } = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch available times.");
        }

        const slots = data.availableSlots || [];

        setAvailableSlots(slots);

        // Restore the previously selected time if it is still available.
        if (pendingTime.current) {
          if (slots.includes(pendingTime.current)) {
            setTime(pendingTime.current);
          } else {
            toast.error(
              "Your previous appointment time is no longer available. Please choose another."
            );
          }

          pendingTime.current = "";
          sessionStorage.removeItem("pendingAppointment");
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Availability error:", error);

        setAvailableSlots([]);
        setSlotError(
          error instanceof Error
            ? error.message
            : "Couldn't load available times."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoadingSlots(false);
        }
      }
    };

    getAvailableSlots();

    return () => controller.abort();
  }, [date, selectedServiceIds]);

  const addService = (service: Service) => {
    if (selectedServices.some((item) => item._id === service._id)) {
      toast.error("This service is already selected!");
      return;
    }

    setSelectedServices((prev) => [...prev, service]);
    toast.success(`${service.name} added!`);
  };

  const removeService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.filter((service) => service._id !== serviceId)
    );

    toast.success("Service removed!");
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (selectedServices.length === 0) {
      toast.error("Please select at least one service.");
      return;
    }

    if (!date || !time) {
      toast.error("Please choose a date and time.");
      return;
    }

    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      const draft: AppointmentDraft = {
        serviceIds: selectedServices.map((service) => service._id),
        date,
        time,
        notes,
      };

      sessionStorage.setItem(
        "pendingAppointment",
        JSON.stringify(draft)
      );

      toast.error("Please log in before booking.");

      navigate("/login", {
        state: { from: "/appointments/book" },
      });

      return;
    }

    try {
      setBooking(true);

      const response = await fetch(
        "https://charming-lotus-salon.onrender.com/api/appointments/book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            services: selectedServices.map((service) => service._id),
            date,
            time,
            notes,
          }),
        }
      );

      const data: { message?: string } = await response
        .json()
        .catch(() => ({}));

      if (response.status === 401) {
        localStorage.removeItem("user");

        sessionStorage.setItem(
          "pendingAppointment",
          JSON.stringify({
            serviceIds: selectedServices.map((service) => service._id),
            date,
            time,
            notes,
          })
        );

        toast.error("Session expired. Please log in again.");

        navigate("/login", {
          state: { from: "/appointments/book" },
        });

        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to book appointment.");
      }

      sessionStorage.removeItem("pendingAppointment");

      toast.success("Appointment booked successfully!");

      setSelectedServices([]);
      setDate("");
      setTime("");
      setNotes("");

      navigate("/appointments");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong.";

      toast.error(message);
    } finally {
      setBooking(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-lotus-brown/20 px-4 py-3 text-sm text-lotus-light placeholder:text-lotus-light/50 outline-none transition-all focus:border-lotus-pink/50 focus:bg-lotus-brown/30 focus:ring-1 focus:ring-lotus-pink/30";

  const container = {
    initial: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const item = {
    initial: {
      opacity: 0,
      y: 12,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <div className="relative mx-auto mt-10 min-h-screen w-full max-w-5xl overflow-hidden px-4 py-10 sm:px-8">
        {/* Background glow */}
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
              ease: "easeInOut",
            }}
            className="absolute -right-20 top-20 h-[400px] w-[400px] rounded-full bg-orange-500/40 blur-[120px]"
          />
        </div>

        {/* Heading */}
        <motion.div
          initial="initial"
          animate="visible"
          variants={container}
          className="mb-12 space-y-3"
        >
          <motion.p
            variants={item}
            className="text-[11px] uppercase tracking-[0.3em] text-lotus-light/60"
          >
            LOTUS BEAUTY PARLOUR
          </motion.p>

          <motion.h1
            variants={item}
            className="font-abril text-3xl font-normal leading-tight text-lotus-pink sm:text-4xl"
          >
            Book Your Moment
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-[13px] leading-6 text-lotus-light/65 sm:text-sm"
          >
            A little time for yourself goes a long way.
            Choose your favourite treatments and let us take care of the rest.
          </motion.p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT SIDE */}
            <div className="space-y-7">
              {/* Services */}
              <motion.section
                initial="initial"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={container}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"
              >
                <motion.div variants={item} className="mb-6">
                  <p className="mb-2 text-[10px] tracking-[0.22em] text-lotus-light/50">
                    STEP 01
                  </p>

                  <h2 className="font-abril text-xl font-normal leading-snug text-lotus-pink sm:text-2xl">
                    Choose Your Services
                  </h2>

                  <p className="mt-2 text-xs text-lotus-light/60 sm:text-[13px]">
                    Select the treatments you'd like to enjoy.
                  </p>
                </motion.div>

                {/* Search */}
                <motion.div variants={item} className="mb-5">
                  <input
                    className={inputClass}
                    type="text"
                    placeholder="Search treatments..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </motion.div>

                {/* Service list */}
                <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
                  {loadingServices ? (
                    <p className="py-8 text-center text-xs text-lotus-light/60">
                      Loading services...
                    </p>
                  ) : filteredServices.length > 0 ? (
                    filteredServices.map((service) => {
                      const isSelected = selectedServices.some(
                        (item) => item._id === service._id
                      );

                      return (
                        <motion.div
                          layout
                          key={service._id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-lotus-brown/10 p-4 transition-all hover:border-lotus-pink/20 hover:bg-white/5"
                        >
                          <div className="min-w-0 space-y-1">
                            <h3 className="text-sm font-medium text-lotus-light sm:text-base">
                              {service.name}
                            </h3>

                            <p className="text-[11px] text-lotus-light/60 sm:text-xs">
                              {service.duration} minutes
                              <span className="mx-2">·</span>
                              ₹{service.price}
                            </p>
                          </div>

                          <button
                            type="button"
                            disabled={isSelected}
                            onClick={() => addService(service)}
                            className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-medium transition-all active:scale-95 sm:text-xs ${
                              isSelected
                                ? "border border-lotus-pink/20 bg-lotus-brown/30 text-lotus-light/60"
                                : "bg-lotus-pink text-lotus-dark hover:bg-lotus-light"
                            }`}
                          >
                            {isSelected ? "Selected ✓" : "+ Select"}
                          </button>
                        </motion.div>
                      );
                    })
                  ) : (
                    <p className="py-8 text-center text-xs text-lotus-light/60">
                      {services.length === 0
                        ? "No services are currently available."
                        : "No matching services found."}
                    </p>
                  )}
                </div>
              </motion.section>

              {/* Selected services */}
              <motion.section
                initial="initial"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={container}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"
              >
                <motion.div variants={item} className="mb-5">
                  <p className="mb-2 text-[10px] tracking-[0.22em] text-lotus-light/50">
                    YOUR SELECTION
                  </p>

                  <h2 className="font-abril text-xl font-normal leading-snug text-lotus-pink sm:text-2xl">
                    Selected Services
                  </h2>
                </motion.div>

                {selectedServices.length > 0 ? (
                  <div className="divide-y divide-white/10">
                    {selectedServices.map((service) => (
                      <div
                        key={service._id}
                        className="flex items-center justify-between gap-3 py-4 first:pt-0"
                      >
                        <div className="min-w-0 space-y-1">
                          <h3 className="text-sm font-medium text-lotus-light">
                            {service.name}
                          </h3>

                          <p className="text-[11px] text-lotus-light/60">
                            {service.duration} min · ₹{service.price}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeService(service._id)}
                          className="shrink-0 text-[11px] text-lotus-pink/80 underline-offset-4 transition hover:text-lotus-pink hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="py-5 text-xs text-lotus-light/60">
                    Your selected treatments will appear here.
                  </p>
                )}

                <div className="mt-4 space-y-3 border-t border-white/10 pt-5">
                  <div className="flex justify-between text-xs text-lotus-light/70">
                    <span>Total duration</span>
                    <span>
                      {Math.floor(totalMinutes / 60)} hr{" "}
                      {totalMinutes % 60} min
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-lotus-light/70">
                      Total amount
                    </span>

                    <span className="font-playfair text-xl font-normal text-lotus-pink">
                      ₹{totalCost}
                    </span>
                  </div>
                </div>
              </motion.section>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-7">
              {/* Date and time */}
              <motion.section
                initial="initial"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={container}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"
              >
                <motion.div variants={item} className="mb-6">
                  <p className="mb-2 text-[10px] tracking-[0.22em] text-lotus-light/50">
                    STEP 02
                  </p>

                  <h2 className="font-abril text-xl font-normal leading-snug text-lotus-pink sm:text-2xl">
                    Choose Your Time
                  </h2>

                  <p className="mt-2 text-xs text-lotus-light/60 sm:text-[13px]">
                    Select a date and preferred appointment time.
                  </p>
                </motion.div>

                {/* Date */}
                <motion.div variants={item} className="space-y-3">
                  <label
                    htmlFor="appointment-date"
                    className="text-xs font-medium text-lotus-light"
                  >
                    Appointment Date
                  </label>

                  <input
                    id="appointment-date"
                    className={inputClass}
                    type="date"
                    value={date}
                    min={new Date().toLocaleDateString("en-CA")}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setTime("");
                    }}
                  />
                </motion.div>

                {/* Time */}
                <motion.div variants={item} className="mt-7">
                  <label className="text-xs font-medium text-lotus-light">
                    Available Times
                  </label>

                  {!date ? (
                    <p className="mt-4 text-xs leading-6 text-lotus-light/60">
                      Choose a date to see available appointment times.
                    </p>
                  ) : selectedServices.length === 0 ? (
                    <p className="mt-4 text-xs leading-6 text-lotus-light/60">
                      Select at least one service to check available times.
                    </p>
                  ) : loadingSlots ? (
                    <p className="mt-4 text-xs text-lotus-light/60">
                      Checking available times...
                    </p>
                  ) : slotError ? (
                    <p className="mt-4 text-xs leading-6 text-red-300">
                      {slotError}
                    </p>
                  ) : availableSlots.length > 0 ? (
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                      {availableSlots.map((slot) => {
                        const [hours, minutes] = slot.split(":").map(Number);
                        const displayTime = new Date(
                          2000,
                          0,
                          1,
                          hours,
                          minutes
                        ).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                        });

                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`rounded-xl border px-3 py-3 text-xs transition-all active:scale-95 ${
                              time === slot
                                ? "border-lotus-pink bg-lotus-pink text-lotus-dark"
                                : "border-white/10 bg-lotus-brown/20 text-lotus-light hover:border-lotus-pink/40 hover:bg-white/5"
                            }`}
                          >
                            {displayTime}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-4 text-xs leading-6 text-lotus-light/60">
                      No available times for this date. Please choose another
                      date.
                    </p>
                  )}
                </motion.div>

                {time && date && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-xl border border-lotus-pink/20 bg-lotus-pink/5 p-4"
                  >
                    <p className="text-[10px] uppercase tracking-widest text-lotus-light/50">
                      Your appointment
                    </p>

                    <p className="mt-2 text-xs text-lotus-pink">
                      {date} · {time}
                    </p>
                  </motion.div>
                )}
              </motion.section>

              {/* Notes */}
              <motion.section
                initial="initial"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={container}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"
              >
                <motion.div variants={item} className="mb-5">
                  <p className="mb-2 text-[10px] tracking-[0.22em] text-lotus-light/50">
                    STEP 03
                  </p>

                  <h2 className="font-abril text-xl font-normal leading-snug text-lotus-pink">
                    Special Requests
                  </h2>

                  <p className="mt-2 text-xs text-lotus-light/60 sm:text-[13px]">
                    Anything you'd like us to know?
                  </p>
                </motion.div>

                <motion.textarea
                  variants={item}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your notes here..."
                  rows={4}
                  className={inputClass + " resize-y"}
                />
              </motion.section>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={
                  booking ||
                  loadingServices ||
                  services.length === 0 ||
                  selectedServices.length === 0 ||
                  !date ||
                  !time ||
                  loadingSlots
                }
                className="w-full rounded-full bg-lotus-pink px-6 py-4 font-playfair text-sm font-medium text-lotus-dark shadow-lg shadow-black/10 transition-colors hover:bg-lotus-light disabled:cursor-not-allowed disabled:opacity-50"
              >
                {booking
                  ? "Booking Your Appointment..."
                  : "Confirm Appointment"}
              </motion.button>

              <p className="text-center text-[11px] leading-6 text-lotus-light/50">
                Your time for yourself begins here.
                <br />
                We look forward to welcoming you to Lotus.
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Appointments;