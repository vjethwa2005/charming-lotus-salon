
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Service {
  _id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  duration: number;
  isActive: boolean;
  isFeatured: boolean;
}

const categories = [
  {
    key: "facial",
    title: "FACIALS",
    number: "01",
    tagline: "Reveal Your Natural Glow",
    description:
      "Refresh your skin with treatments designed to restore your natural radiance.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "nails",
    title: "NAILS",
    number: "02",
    tagline: "Pretty Hands, Happier You",
    description:
      "From classic nail care to polished finishes, enjoy a little self-care.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "hair",
    title: "HAIR",
    number: "03",
    tagline: "Healthy Hair, Beautiful You",
    description:
      "Discover your style with hair care, colour and styling treatments.",
    image:
      "https://images.unsplash.com/photo-1560869713-da86a9ecf4e8?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "makeup",
    title: "MAKEUP",
    number: "04",
    tagline: "For Every Moment",
    description:
      "Feel confident and beautiful for celebrations and everyday moments.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
  },
  {
    key: "threading & waxing",
    title: "Waxing",
    number: "05",
    tagline: "For a Fresh Start",
    description:
      "Sometimes you need to cut those grass down.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: "easeOut" as const,
    },
  },
};

const Services = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/services"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }

        const data: Service[] = await response.json();
        setServices(data);
      } catch (error) {
        console.error("Error fetching services:", error);
        setError("Unable to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  

  const filteredServices = services.filter(
    (service) =>
      service.category?.toLowerCase() === selectedCategory &&
      service.isActive,
      

  );

  const openCategory = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <section
      id="services"
      className="relative isolate w-full scroll-mt-24"
    >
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
          className="absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-orange-500/60 blur-[120px]"
        />
      </div>

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-24 sm:px-10 lg:px-12 xl:px-16">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1 }}
              className="mb-4 text-xs tracking-[0.35em] text-lotus-pink uppercase"
            >
              Beauty · Care · Confidence
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="font-abril text-5xl text-lotus-pink text-shadow-lotus sm:text-6xl lg:text-7xl"
            >
              OUR SERVICES
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="max-w-sm font-playfair text-lg leading-relaxed text-lotus-light/80 sm:text-right"
          >
            A little care, a little luxury, and a moment just for you.
          </motion.p>
        </div>

        {/* Service cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {categories.map((category) => {
            const categoryServices = services.filter(
              (service) =>
                service.category?.toLowerCase() === category.key &&
                service.isActive
            );

            return (
              <motion.article
                key={category.key}
                variants={item}
                className="group flex h-full flex-col overflow-hidden rounded-t-3xl border border-lotus-pink/40 bg-black/10 transition-colors duration-500 hover:border-lotus-pink/80"
              >
                {/* Image */}
                <div className="relative  overflow-hidden">
                  {/* <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.opacity = "0";
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  /> */}

                  {/* <div className="absolute inset-0 bg-gradient-to-t from-[#46140f]/70 via-transparent to-transparent" /> */}

                  <span className="absolute bottom-3 left-5 font-playfair text-4xl text-lotus-pink/90">
                    {category.number}
                  </span>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-5 sm:p-5 lg:p-4 2xl:p-6">
                  <p className="mb-3 text-xs tracking-[0.3em] text-lotus-pink/80 bg-lotus-dark/10">
                    {category.title}
                  </p>

                  <h2 className="mb-3 font-playfair text-2xl leading-tight text-lotus-pink 2xl:text-3xl">
                    {category.tagline}
                  </h2>

                  <p className="mb-5 text-sm leading-relaxed text-lotus-light/80">
                    {category.description}
                  </p>

                  <div className="mb-4 h-px w-12 bg-lotus-pink/60" />

                  {/* Preview real services from MongoDB */}
                  {loading ? (
                    <p className="text-sm text-lotus-light/60">
                      Loading treatments...
                    </p>
                  ) : error ? (
                    <p className="text-sm text-lotus-light/70">
                      Explore our available treatments.
                    </p>
                  ) : categoryServices.length > 0 ? (
                    <ul className="mb-6 space-y-2">
                      {categoryServices.slice(0, 4).map((service) => (
                        <li
                          key={service._id}
                          className="flex items-start gap-2 text-sm text-lotus-light/90"
                        >
                          <span className="text-lotus-pink">✦</span>
                          <span>{service.name}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mb-6 text-sm text-lotus-light/60">
                      Discover our available treatments.
                    </p>
                  )}

                  {/* Keep the action at the bottom */}
                  <button
                    type="button"
                    onClick={() => openCategory(category.key)}
                    className="mt-auto flex w-full cursor-pointer items-center justify-between gap-3 border-t border-lotus-pink/25 pt-5 text-left text-xs tracking-[0.16em] text-lotus-pink transition-colors duration-300 hover:text-white"
                  >
                    <span>VIEW SERVICES</span>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lotus-pink text-xl text-lotus-dark transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Footer detail */}
        <div className="mt-16 flex items-center justify-center gap-5">
          <div className="h-px w-16 bg-lotus-pink/40" />
          <span className="font-playfair text-sm italic tracking-widest text-lotus-pink/80">
            Beauty looks good on you
          </span>
          <div className="h-px w-16 bg-lotus-pink/40" />
        </div>
      </div>

      {/* Existing services modal */}
     
{selectedCategory && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    onClick={() => setSelectedCategory(null)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedCategory} services`}
      className="relative max-h-[85vh] w-full max-w-[650px] overflow-y-auto rounded-sm border border-lotus-dark/20 bg-lotus-pink p-7 shadow-2xl sm:p-10"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={() => setSelectedCategory(null)}
        aria-label="Close services modal"
        className="absolute right-5 top-4 flex h-9 w-9 cursor-pointer items-center justify-center text-3xl font-light text-lotus-dark transition-all duration-300 hover:rotate-90 hover:text-lotus-brown"
      >
        ×
      </button>

      {/* Decorative top line */}
      <div className="mx-auto mb-7 h-px w-12 bg-lotus-brown/60" />

      {/* Introductory label */}
      <p className="mb-4 text-center text-[10px] tracking-[0.35em] text-lotus-brown">
        DISCOVER YOUR NEXT TREATMENT
      </p>

      {/* Category heading */}
      <h2 className="mb-3 text-center font-abril text-4xl text-lotus-dark sm:text-5xl">
        {categories.find(
          (category) => category.key === selectedCategory
        )?.title ?? selectedCategory.toUpperCase()}
      </h2>

      <p className="mb-8 text-center font-playfair text-sm italic text-lotus-dark/70">
        A little time, entirely for you.
      </p>

      {/* Bottom heading divider */}
      <div className="mb-5 h-px w-full bg-lotus-dark/15" />

      {/* Loading state */}
      {loading ? (
        <p className="py-10 text-center font-playfair text-lg text-lotus-dark">
          Preparing your experience...
        </p>
      ) : error ? (
        <p className="py-10 text-center text-sm text-red-800">
          {error}
        </p>
      ) : filteredServices.length === 0 ? (
        <p className="py-10 text-center font-playfair text-lg text-lotus-dark">
          No services available in this category yet.
        </p>
      ) : (
        <div>
          {filteredServices.map((service, index) => (
            <div
              key={service._id}
              className={`flex gap-4 py-5 ${
                index !== filteredServices.length - 1
                  ? "border-b border-lotus-dark/15"
                  : ""
              }`}
            >
              {/* Optional service image */}
              {service.image && (
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-24 w-24 shrink-0 object-cover sm:h-28 sm:w-28"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              )}

              {/* Service details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-playfair text-lg text-lotus-dark sm:text-xl">
                    {service.name}
                  </h3>

                  <p className="font-playfair text-lg text-lotus-brown">
                    ₹{service.price}
                  </p>
                </div>

                {service.description && (
                  <p className="mt-2 text-sm leading-6 text-lotus-dark/80">
                    {service.description}
                  </p>
                )}

                <p className="mt-3 text-[10px] tracking-[0.2em] text-lotus-dark/65">
                  {service.duration} MINUTES
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Decorative bottom line */}
      <div className="mx-auto mt-7 h-px w-12 bg-lotus-brown/60" />

      <p className="mt-4 text-center text-[9px] tracking-[0.3em] text-lotus-dark/60">
        LOTUS · YOUR MOMENT OF BEAUTY
      </p>
    </div>
  </div>
)}

    </section>
  );
};

export default Services;
