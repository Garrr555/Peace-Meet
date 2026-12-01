import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="mt-auto bg-white/10 opacity-70">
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
              <p className="text-[13px] tracking-wide text-white font-extrabold">
                Peace <span className="text-white font-extrabold">Meet</span>
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div className="">
            <p className="text-center text-[11px] text-white font-extrabold sm:text-left">
              © {new Date().getFullYear()} Peace Meet. All rights reserved.
            </p>
          </div>

          {/* Description */}
          <p className="text-xs leading-relaxed text-white font-extrabold sm:text-center">
            Manage meetings, schedules, and team activities in one place.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
