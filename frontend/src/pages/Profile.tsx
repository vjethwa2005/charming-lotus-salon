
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

  return (
    <>
      <Toaster />

      <section className="min-h-screen w-full px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          {/* Heading */}

          <h1 className="font-abril text-5xl text-lotus-pink sm:text-6xl">
            MY PROFILE
          </h1>

          {/* Profile details */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-lotus-pink text-lotus-dark">
                <span className="font-abril text-3xl">L</span>
              </div>

              <div>
                <h2 className="font-playfair text-2xl text-lotus-pink">
                  {user.name || "My Account"}
                </h2>
                <p className="mt-1 text-sm text-lotus-light/60">
                  Lotus Beauty Parlour Member
                </p>
              </div>
            </div>

            <div className="my-7 border-t border-white/10" />

            <h3 className="text-lg font-semibold text-lotus-light">
              Account Information
            </h3>

            <p className="mt-2 text-lotus-light/70">{user.email}</p>
          </div>

          {/* Account actions */}
          <div className="mt-6 space-y-4">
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

            <button
              onClick={() => navigate("/appointments/book")}
              className="w-full rounded-full bg-lotus-pink px-6 py-4 font-playfair text-lotus-dark transition hover:bg-lotus-light"
            >
              Book a New Appointment
            </button>

            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-lotus-pink/30 px-6 py-4 font-playfair text-lotus-pink transition hover:bg-lotus-pink/10"
            >
              <span>↪</span>
              Log Out
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profile;
