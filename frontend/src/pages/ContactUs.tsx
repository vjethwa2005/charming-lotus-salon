
import { motion } from "framer-motion";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const postContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send your message");
      }

      toast.success("Your message has been sent!");

      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-lotus-brown/20 px-4 py-3 text-lotus-light placeholder:text-lotus-light/50 outline-none transition focus:bg-lotus-brown/30 focus:ring-1 focus:ring-lotus-pink/50";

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
    <main
      id="contact"
      className="min-h-[80vh] px-5 py-10 text-lotus-light sm:px-8 sm:py-12"
    >
      <Toaster position="top-right" />

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial="initial"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="mb-8"
        >
          <motion.p className="mb-3 text-xs uppercase tracking-[0.3em] text-lotus-pink sm:text-sm">
            We'd love to hear from you
          </motion.p>

          <motion.h1
            variants={item}
            className="font-abril text-4xl text-lotus-pink text-shadow-lotus sm:text-6xl lg:text-7xl"
          >
            Let's Connect
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-sm leading-7 text-lotus-light/70 sm:text-base"
          >
            Have a question about our services or appointments?
            Send us a message. We'd be happy to help.
          </motion.p>
        </motion.div>

        {/* Contact information and form */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.5fr_1.5fr] md:gap-16">
          {/* Static contact information */}
          <motion.section
            className="flex flex-col gap-7 md:gap-8"
            initial="initial"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
          >
            <motion.div
              variants={item}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lotus-brown/40 text-lotus-pink">
                <span className="text-xl">☎</span>
              </div>

              <div>
                <h3 className="font-semibold text-lotus-pink">
                  Call Us
                </h3>
                <p className="mt-1 text-sm text-lotus-light/70">
                  Demo - 9888901445
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lotus-brown/40 text-lotus-pink">
                <span className="text-xl">◷</span>
              </div>

              <div>
                <h3 className="font-semibold text-lotus-pink">
                  Opening Hours
                </h3>
                <p className="mt-1 text-sm text-lotus-light/70">
                  Monday – Saturday
                </p>
                <p className="mt-1 text-sm text-lotus-light/70">
                  9:00 - 18:00
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lotus-brown/40 text-lotus-pink">
                <span className="text-xl">⌖</span>
              </div>

              <div>
                <h3 className="font-semibold text-lotus-pink">
                  Visit Us
                </h3>
                <p className="mt-1 text-sm leading-6 text-lotus-light/70">
                  Near M.B park, Chikhli Road, Vyara
                </p>
              </div>
            </motion.div>
          </motion.section>

          {/* Contact form */}
          <section className="rounded-2xl border border-lotus-pink/15 bg-lotus-dark/30 p-5 sm:p-8">
            <h2 className="mb-2 font-abril text-xl text-lotus-pink sm:text-2xl">
              Send Us a Message
            </h2>

            <p className="mb-7 text-sm text-lotus-light/60">
              Fill in the details below and we'll get back to you.
            </p>

            <motion.form
              initial="initial"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={container}
              onSubmit={postContact}
              className="space-y-5"
            >
              <motion.div variants={item} className="space-y-2">
                <label htmlFor="name" className="text-sm text-lotus-pink">
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className={inputClass}
                  required
                />
              </motion.div>

              <motion.div variants={item} className="space-y-2">
                <label htmlFor="email" className="text-sm text-lotus-pink">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                />
              </motion.div>

              <motion.div variants={item} className="space-y-2">
                <label htmlFor="message" className="text-sm text-lotus-pink">
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  rows={5}
                  maxLength={2000}
                  className={`${inputClass} resize-y`}
                  required
                />
              </motion.div>

              <motion.button
                variants={item}
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-lotus-pink px-6 py-3 font-semibold text-lotus-dark transition hover:bg-lotus-light active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </motion.form>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ContactUs;
