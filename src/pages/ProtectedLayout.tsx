import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ProtectedLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="h-full bg-slate-50 text-slate-900 flex flex-col font-sans bg-[url('/layout_bg.png')] bg-cover bg-center bg-no-repeat">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default ProtectedLayout;
