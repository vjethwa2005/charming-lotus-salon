import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "https://charming-lotus-salon.onrender.com/api/user/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.user) {
        throw new Error("The server did not return user details.");
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Welcome back!");

      const pendingAppointment = sessionStorage.getItem(
        "pendingAppointment"
      );

      const destination = pendingAppointment
        ? "/appointments/book"
        : location.state?.from || "/";

      navigate(destination, { replace: true });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-lotus-brown/20 px-4 py-3 text-lotus-light placeholder:text-lotus-light/60 outline-none transition-colors focus:bg-lotus-brown/30 focus:ring-1 focus:ring-lotus-pink/50";

  return (
    <div className="flex min-h-[80vh] w-full items-center justify-center px-4 py-10 sm:px-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-6 rounded-2xl bg-lotus-brown/15 p-5 sm:p-8"
      >
        <div className="space-y-2 text-center">
          <h1 className="font-abril text-3xl text-lotus-pink sm:text-4xl">
            Welcome Back
          </h1>

          <p className="text-sm text-lotus-light/70">
            Sign in to book your beauty session.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-lotus-pink">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-lotus-pink">
            Password
          </label>

          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-lotus-pink px-6 py-3 font-semibold text-lotus-dark transition-colors hover:bg-lotus-light active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="text-center text-sm text-lotus-light/80">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-lotus-pink underline-offset-4 hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;