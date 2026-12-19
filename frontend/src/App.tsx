import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/Mainlayout";

import ScrollToHash from "./components/ScrollToHash";
import About from "./pages/AboutUs";
import Admin from "./pages/Admin";
import Appointments from "./pages/Appointments";
import Contact from "./pages/ContactUs";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MyAppointments from "./pages/MyAppointments";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Services from "./pages/Services";

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
       <Toaster position="bottom-center" />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/appointments/book" element={<Appointments />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;