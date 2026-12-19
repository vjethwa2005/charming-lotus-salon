
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Register button clicked");

    try {
      setLoading(true);

      console.log("Sending registration request...");

      const response = await fetch("https://charming-lotus-salon.onrender.com/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      console.log("Response received:", response.status);

      const data = await response.json();

      console.log("Response data:", data);

      if (!response.ok) {
        throw new Error(data.message || "Register failed");
      }

      console.log("Registration successful. Navigating...");

      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Welcome to Lotus!");
      navigate("/");
    } catch (error) {
      console.error("Registration error:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.";

      console.log(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-lotus-brown/20 px-4 py-3 text-lotus-light placeholder:text-lotus-light/60 outline-none transition-colors focus:bg-lotus-brown/30 focus:ring-1 focus:ring-lotus-pink/50";

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md space-y-6 rounded-2xl bg-lotus-brown/15 p-6 sm:p-8"
      >
        <div className="space-y-2 text-center">
          <h1 className="font-abril text-4xl text-lotus-pink">
            Create Account
          </h1>

          <p className="text-sm text-lotus-light/70">
            Join Lotus and make time for yourself.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="name" className="text-lotus-pink">
            Name
          </label>

          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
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
            autoComplete="new-password"
            required
            minLength={6}
            placeholder="Create a password"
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
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-lotus-light/80">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-lotus-pink underline-offset-4 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
