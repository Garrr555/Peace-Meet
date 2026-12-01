import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-blue-100 bg-white opacity-80">
      <div className="px-4 py-3 lg:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Link to="/">
              <img
                src="/logo.png"
                alt="Peace Meet Logo"
                className="size-7 shrink-0"
              />
            </Link>

            <div>
              <p className="text-[13px] font-bold tracking-wide text-slate-900">
                Peace <span className="text-blue-600">Meet</span>
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div className="">
            <p className="text-center text-[11px] text-slate-400 sm:text-left">
              © {new Date().getFullYear()} Peace Meet. All rights reserved.
            </p>
          </div>

          {/* Description */}
          <p className="text-xs leading-relaxed text-slate-500 sm:text-center">
            Manage meetings, schedules, and team activities in one place.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
