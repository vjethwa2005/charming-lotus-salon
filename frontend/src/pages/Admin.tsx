import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://charming-lotus-salon.onrender.com/api";

type Section = "overview" | "appointments" | "services" | "customers";

interface Service {
  _id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
  description?: string;
  image: string;
  isActive: boolean;
  isFeatured?: boolean;
}

interface Appointment {
  _id: string;
  date: string;
  time: string;
  status: string;
  paymentStatus?: string;
  notes?: string;
  user?: {
    name?: string;
    email?: string;
    phone?: number;
  };
  services: Service[];
}

interface Customer {
  _id: string;
  name: string;
  email: string;
  phone?: number;
  role?: string;
}

const emptyService = {
  name: "",
  category: "Hair",
  price: "",
  duration: "",
  description: "",
  image: "",
  isActive: true,
  isFeatured: false,
};

const Admin = () => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<Section>("overview");

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [serviceForm, setServiceForm] = useState(emptyService);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Automatically include HttpOnly cookie on every protected request.
  const request = async (url: string, options: RequestInit = {}) => {
    const response = await fetch(`${API}${url}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (response.status === 401) {
      localStorage.removeItem("user");
      navigate("/login");
      throw new Error("Session expired. Please log in again.");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  };

  // Fetch dashboard data.
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [appointmentData, serviceData, customerData] = await Promise.all([
        request("/appointments"),
        request("/services"),
        request("/user/admin/customers"),
      ]);

      setAppointments(
        Array.isArray(appointmentData)
          ? appointmentData
          : appointmentData.appointments || []
      );

      setServices(
        Array.isArray(serviceData)
          ? serviceData
          : serviceData.services || []
      );

      setCustomers(
        Array.isArray(customerData)
          ? customerData
          : customerData.customers || []
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user?.role !== "admin") {
        navigate("/");
        return;
      }
    } catch {
      navigate("/login");
      return;
    }

    fetchDashboardData();
  }, []);

  // Update an appointment's status.
  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      await request(`/appointments/admin/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment._id === id ? { ...appointment, status } : appointment
        )
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed");
    }
  };

  // Open the service form for adding or editing.
  const openServiceForm = (service?: Service) => {
    if (service) {
      setEditingId(service._id);
      setServiceForm({
        name: service.name,
        category: service.category,
        price: String(service.price),
        duration: String(service.duration),
        description: service.description || "",
        image: service.image,
        isActive: service.isActive,
        isFeatured: service.isFeatured || false,
      });
    } else {
      setEditingId(null);
      setServiceForm(emptyService);
    }

    setShowServiceForm(true);
  };

  // Save a new service or update an existing one.
  const saveService = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);

      const payload = {
        ...serviceForm,
        price: Number(serviceForm.price),
        duration: Number(serviceForm.duration),
      };

      if (editingId) {
        await request(`/services/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
      } else {
        await request("/services", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      setShowServiceForm(false);
      setServiceForm(emptyService);
      setEditingId(null);

      const updatedServices = await request("/services");

      setServices(
        Array.isArray(updatedServices)
          ? updatedServices
          : updatedServices.services || []
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not save service");
    } finally {
      setSaving(false);
    }
  };

  // Delete a service.
  const deleteService = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      await request(`/services/${id}`, { method: "DELETE" });

      setServices((previous) =>
        previous.filter((service) => service._id !== id)
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    }
  };

  // Logout.
  const logout = async () => {
    try {
      await fetch(`${API}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };
  

  const pendingCount = appointments.filter(
    (a) => a.status === "pending"
  ).length;

  const completedCount = appointments.filter(
    (a) => a.status === "completed"
  ).length;

  const activeServices = services.filter((s) => s.isActive).length;

  const formatDate = (date: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const navItems: { id: Section; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "appointments", label: "Appointments" },
    { id: "services", label: "Services" },
    { id: "customers", label: "Customers" },
  ];

  return (
    <div className="min-h-screen bg-[#f5eee8] text-[#310a08] md:flex">
      {/* SIDEBAR */}
      <aside className="flex w-full flex-col bg-[#310a08] p-6 text-[#f4cbcb] md:fixed md:inset-y-0 md:w-64">
        <div className="mb-10">
          <h1 className="font-abril text-3xl tracking-wide">LOTUS</h1>
          <p className="mt-1 text-xs tracking-[0.25em] text-[#c69a91]">
            ADMIN PANEL
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm transition ${
                activeSection === item.id
                  ? "bg-[#944440] text-white"
                  : "text-[#e3dcdc] hover:bg-[#57160d]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={logout}
          className="mt-8 rounded-lg px-4 py-3 text-left text-sm text-[#e3dcdc] hover:bg-[#57160d] md:mt-auto"
        >
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 md:ml-64 lg:p-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#944440]">LOTUS BEAUTY PARLOUR</p>
            <h2 className="mt-1 font-playfair text-3xl capitalize">
              {activeSection}
            </h2>
          </div>

          <button
            onClick={fetchDashboardData}
            className="rounded-lg border border-[#944440]/30 px-4 py-2 text-sm hover:bg-white"
          >
            Refresh data
          </button>
        </header>

        {loading ? (
          <p className="py-16 text-center text-[#944440]">
            Loading dashboard...
          </p>
        ) : error ? (
          <div className="rounded-xl bg-white p-6 text-red-800">
            <p>{error}</p>
            <button onClick={fetchDashboardData} className="mt-3 underline">
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* OVERVIEW */}
            {activeSection === "overview" && (
              <section>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total bookings", value: appointments.length },
                    { label: "Pending bookings", value: pendingCount },
                    { label: "Completed bookings", value: completedCount },
                    { label: "Total customers", value: customers.length },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white p-6 shadow-sm"
                    >
                      <p className="text-sm text-[#944440]">{stat.label}</p>
                      <h3 className="mt-3 font-playfair text-4xl">
                        {stat.value}
                      </h3>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-playfair text-xl">
                      Recent appointments
                    </h3>
                    <button
                      onClick={() => setActiveSection("appointments")}
                      className="text-sm text-[#944440] underline"
                    >
                      View all
                    </button>
                  </div>

                  <AppointmentTable
                    appointments={appointments.slice(0, 5)}
                    onStatusChange={updateAppointmentStatus}
                    formatDate={formatDate}
                  />
                </div>

                <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="font-playfair text-xl">Services overview</h3>
                  <p className="mt-3 text-sm text-[#944440]">
                    {services.length} total services · {activeServices} active
                  </p>
                  <button
                    onClick={() => setActiveSection("services")}
                    className="mt-4 text-sm underline"
                  >
                    Manage services
                  </button>
                </div>
              </section>
            )}

            {/* APPOINTMENTS */}
            {activeSection === "appointments" && (
              <section className="rounded-xl bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6">
                  <h3 className="font-playfair text-2xl">All appointments</h3>
                  <p className="mt-1 text-sm text-[#944440]">
                    View bookings and manage their status.
                  </p>
                </div>

                <AppointmentTable
                  appointments={appointments}
                  onStatusChange={updateAppointmentStatus}
                  formatDate={formatDate}
                />
              </section>
            )}

            {/* SERVICES */}
            {activeSection === "services" && (
              <section>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-playfair text-2xl">Manage services</h3>
                    <p className="mt-1 text-sm text-[#944440]">
                      {activeServices} active out of {services.length} services
                    </p>
                  </div>

                  <button
                    onClick={() => openServiceForm()}
                    className="rounded-lg bg-[#57160d] px-5 py-3 text-sm text-white hover:bg-[#944440]"
                  >
                    + Add service
                  </button>
                </div>

                {showServiceForm && (
                  <form
                    onSubmit={saveService}
                    className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow-sm sm:grid-cols-2"
                  >
                    <h3 className="font-playfair text-xl sm:col-span-2">
                      {editingId ? "Edit service" : "Add new service"}
                    </h3>

                    <input
                      required
                      placeholder="Service name"
                      value={serviceForm.name}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          name: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3"
                    />

                    <select
                      value={serviceForm.category}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          category: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3"
                    >
                      <option>Hair</option>
                      <option>Skin</option>
                      <option>Threading & Waxing</option>
                      <option>Nails</option>
                      <option>Makeup</option>
                    </select>

                    <input
                      required
                      type="number"
                      min="0"
                      placeholder="Price"
                      value={serviceForm.price}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          price: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3"
                    />

                    <input
                      required
                      type="number"
                      min="1"
                      placeholder="Duration in minutes"
                      value={serviceForm.duration}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          duration: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3"
                    />

                    <input
                      required
                      placeholder="Image URL"
                      value={serviceForm.image}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          image: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3 sm:col-span-2"
                    />

                    <textarea
                      placeholder="Description"
                      value={serviceForm.description}
                      onChange={(e) =>
                        setServiceForm({
                          ...serviceForm,
                          description: e.target.value,
                        })
                      }
                      className="rounded-lg border p-3 sm:col-span-2"
                    />

                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={serviceForm.isActive}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            isActive: e.target.checked,
                          })
                        }
                      />
                      Active
                    </label>

                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={serviceForm.isFeatured}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            isFeatured: e.target.checked,
                          })
                        }
                      />
                      Featured
                    </label>

                    <div className="flex gap-3 sm:col-span-2">
                      <button
                        disabled={saving}
                        className="rounded-lg bg-[#57160d] px-5 py-3 text-sm text-white disabled:opacity-50"
                      >
                        {saving ? "Saving..." : "Save service"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowServiceForm(false)}
                        className="rounded-lg border px-5 py-3 text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {services.map((service) => (
                    <div
                      key={service._id}
                      className="rounded-xl bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-playfair text-xl">
                            {service.name}
                          </h4>
                          <p className="mt-1 text-sm text-[#944440]">
                            {service.category}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            service.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {service.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <div className="mt-5 flex justify-between text-sm">
                        <span>₹{service.price}</span>
                        <span>{service.duration} min</span>
                      </div>

                      <div className="mt-5 flex gap-4 border-t pt-4 text-sm">
                        <button
                          onClick={() => openServiceForm(service)}
                          className="text-[#944440] underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteService(service._id)}
                          className="text-red-700 underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* CUSTOMERS */}
            {activeSection === "customers" && (
              <section className="rounded-xl bg-white p-5 shadow-sm sm:p-7">
                <h3 className="mb-6 font-playfair text-2xl">
                  Registered customers
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[550px] text-left text-sm">
                    <thead className="border-b text-[#944440]">
                      <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Phone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers
                        .filter((customer) => customer.role !== "admin")
                        .map((customer) => (
                          <tr key={customer._id} className="border-b">
                            <td className="p-3">{customer.name}</td>
                            <td className="p-3">{customer.email}</td>
                            <td className="p-3">{customer.phone || "—"}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {customers.length === 0 && (
                  <p className="py-8 text-center text-[#944440]">
                    No customers found.
                  </p>
                )}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
};

// Reusable appointment table used in Overview and Appointments.
const AppointmentTable = ({
  appointments,
  onStatusChange,
  formatDate,
}: {
  appointments: Appointment[];
  onStatusChange: (id: string, status: string) => void;
  formatDate: (date: string) => string;
}) => {
  if (appointments.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-[#944440]">
        No appointments found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="border-b text-[#944440]">
          <tr>
            <th className="p-3">Customer</th>
            <th className="p-3">Services</th>
            <th className="p-3">Date</th>
            <th className="p-3">Time</th>
            <th className="p-3">Payment</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appointment) => (
            <tr key={appointment._id} className="border-b align-top">
              <td className="p-3">
                <p className="font-medium">
                  {appointment.user?.name || "Customer"}
                </p>
                <p className="mt-1 text-xs text-[#944440]">
                  {appointment.user?.email || ""}
                </p>
              </td>

              <td className="max-w-48 p-3">
                {appointment.services
                  ?.map((service) => service.name)
                  .join(", ") || "—"}
              </td>

              <td className="whitespace-nowrap p-3">
                {formatDate(appointment.date)}
              </td>

              <td className="whitespace-nowrap p-3">{appointment.time}</td>

              <td className="p-3 capitalize">
                {appointment.paymentStatus || "—"}
              </td>

              <td className="p-3">
                <select
                  value={appointment.status}
                  onChange={(e) =>
                    onStatusChange(appointment._id, e.target.value)
                  }
                  className="rounded-md border border-[#944440]/30 bg-[#f5eee8] px-2 py-2 text-xs"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;