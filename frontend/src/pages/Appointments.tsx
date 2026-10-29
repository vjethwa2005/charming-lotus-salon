import { useEffect, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type Service = {
  _id: string;
  name: string;
  price: number;
  duration: number;
};

const Appointments = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
  ];

  const totalCost = selectedServices.reduce(
    (total, service) => total + service.price,
    0
  );

  const totalMinutes = selectedServices.reduce(
    (total, service) => total + service.duration,
    0
  );

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch services");
        return res.json();
      })
      .then((data) => setServices(data))
      .catch((error) => {
        console.error("Error fetching services:", error);
        toast.error("Couldn't load services. Please try again.");
      });
  }, []);

  const addService = (service: Service) => {
    setSelectedServices((prev) => {
      if (prev.some((item) => item._id === service._id)) {
        toast.error("This service is already selected!");
        return prev;
      }

      toast.success(`${service.name} added!`);
      return [...prev, service];
    });
  };

  const removeService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.filter((service) => service._id !== serviceId)
    );
    toast.success("Service removed!");
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (selectedServices.length === 0) {
    toast.error("Please select at least one service.");
    return;
  }

  if (!date || !time) {
    toast.error("Please choose a date and time.");
    return;
  }

  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Please log in before booking.");
    navigate("/login");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:5000/api/appointments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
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

    if (!response.ok) {
      throw new Error(data.message || "Failed to book appointment.");
    }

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
  }
};

  const buttonClass =
    "shrink-0 rounded-xl bg-lotus-pink px-4 py-2 text-sm text-lotus-dark transition-colors hover:bg-lotus-light active:scale-95";

  const inputClass =
    "w-full rounded-xl bg-lotus-brown/20 px-4 py-3 text-lotus-light placeholder:text-lotus-light/60 outline-none transition-colors focus:bg-lotus-brown/30 focus:ring-1 focus:ring-lotus-pink/50";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-100 mt-10 flex w-full max-w-2xl flex-col gap-8 px-4 py-8 sm:px-8 bg-lotus-brown/10"
    >
      <Toaster position="bottom-center" reverseOrder={false} />

      <h1 className="font-abril text-5xl text-lotus-pink sm:text-6xl">
        Book us now
      </h1>

      {/* Search */}
      <input
        className={inputClass + " max-w-160"}
        type="text"
        placeholder="Search services..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Available services */}
      <section className="w-full max-w-160">
        <h2 className="mb-3 text-2xl text-lotus-pink">
          Our Services
        </h2>

        <div className="max-h-96 space-y-1 overflow-y-auto rounded-2xl bg-lotus-brown/20 p-2">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => {
              const isSelected = selectedServices.some(
                (item) => item._id === service._id
              );

              return (
                <div
                  key={service._id}
                  className="flex items-center justify-between gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-lg text-lotus-light">
                      {service.name}
                    </h3>

                    <p className="text-sm text-lotus-light/70">
                      {service.duration} min · ₹{service.price}
                    </p>
                  </div>

                  <button
                    className={
                      isSelected
                        ? "shrink-0 rounded-xl bg-lotus-brown px-4 py-2 text-sm text-lotus-light transition-transform active:scale-95"
                        : buttonClass
                    }
                    type="button"
                    onClick={() => addService(service)}
                  >
                    {isSelected ? "Selected ✓" : "+ Select"}
                  </button>
                </div>
              );
            })
          ) : (
            <p className="p-4 text-sm text-lotus-light/70">
              No services found.
            </p>
          )}
        </div>
      </section>

      {/* Appointment date */}
      <div className="flex w-full max-w-160 flex-col gap-2">
        <label htmlFor="appointment-date" className="text-lg text-lotus-pink">
          Choose your appointment date
        </label>

        <input
          id="appointment-date"
          className={inputClass}
          type="date"
          value={date}
          min={new Date().toLocaleDateString("en-CA")}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Appointment time */}
      <section className="w-full max-w-160">
        <h2 className="text-2xl text-lotus-pink">Choose a time</h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              className={
                time === slot
                  ? "rounded-xl bg-lotus-pink px-4 py-2 text-lotus-dark transition-transform active:scale-95"
                  : "rounded-xl bg-lotus-brown/20 px-4 py-2 text-lotus-light transition-colors hover:bg-white/10 active:scale-95"
              }
            >
              {slot}
            </button>
          ))}
        </div>
      </section>

      {/* Notes */}
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Any special notes for the beautician?"
        rows={4}
        className={inputClass + " max-w-160 resize-y"}
      />

      {/* Selected services */}
      <section className="w-full max-w-160">
        <h2 className="mb-3 text-2xl text-lotus-pink">
          Selected Services
        </h2>

        <div className="space-y-1 rounded-2xl bg-lotus-brown/20 p-2">
          {selectedServices.length > 0 ? (
            selectedServices.map((service) => (
              <div
                key={service._id}
                className="flex items-center justify-between gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-lg text-lotus-light">
                    {service.name}
                  </h3>

                  <p className="text-sm text-lotus-light/70">
                    {service.duration} min · ₹{service.price}
                  </p>
                </div>

                <button
                  className={buttonClass}
                  type="button"
                  onClick={() => removeService(service._id)}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <p className="p-3 text-sm text-lotus-light/70">
              No services selected yet.
            </p>
          )}

          <div className="mt-2 flex flex-col gap-1 rounded-xl p-3 text-lotus-light">
            <p className="text-lg">Total Cost: ₹{totalCost}</p>
            <p className="text-sm text-lotus-light/70">
              Total Duration: {Math.floor(totalMinutes / 60)} hr{" "}
              {totalMinutes % 60} min
            </p>
          </div>
        </div>
      </section>

      {/* Submit */}
      <button
        type="submit"
        className="w-full max-w-160 rounded-xl bg-lotus-pink px-6 py-3 font-semibold text-lotus-dark transition-colors hover:bg-lotus-light active:scale-[0.99]"
      >
        Book Appointment
      </button>
    </form>
  );
};

export default Appointments;
