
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
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please log in to view your appointments.");
      navigate("/login");
      return;
    }

    const getAppointments = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/appointments",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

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

  return (
    <>
      <Toaster />

      <div className="mx-auto mt-10 w-full max-w-5xl space-y-8 px-4 py-8 sm:px-8">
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
  <div
    key={appointment._id}
    className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
  >
    {/* Header: Date, time and status */}
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7">
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-full border border-lotus-pink/30 bg-lotus-pink/10 px-4 py-2 text-sm text-lotus-pink">
          <span className="mr-2">DATE</span>
          {appointment.date}
        </div>

        <div className="rounded-full border border-lotus-pink/30 bg-lotus-pink/10 px-4 py-2 text-sm text-lotus-pink">
          <span className="mr-2">TIME</span>
          {appointment.time}
        </div>
      </div>

      <span className="rounded-full bg-lotus-pink px-4 py-2 text-sm capitalize text-lotus-dark">
        {appointment.status}
      </span>
    </div>

    {/* Services section */}
    <div className="space-y-5 px-5 py-6 sm:px-7">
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
    </div>
  </div>
))}

          </div>
        )}
      </div>
    </>
  );
};

export default MyAppointments;
