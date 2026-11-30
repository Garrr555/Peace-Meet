/* eslint-disable react-hooks/set-state-in-effect */
import { Link, useLocation } from "react-router";
import { useAuthStore } from "../store/auth.store";
import { useEffect, useState } from "react";
import { LogOutIcon, MenuIcon, XIcon } from "lucide-react";

import { navItems } from "../data/navItems";
import LogoutModal from "./LogoutModal";
import ProfileModal from "./ProfileModal";

const Navbar = () => {
  const { pathname } = useLocation();
  const { user } = useAuthStore();
  console.log(user);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const items = navItems(user?.role ?? "");

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {logoutOpen && <LogoutModal setLogoutOpen={setLogoutOpen} />}

      {profileOpen && user && (
        <ProfileModal user={user} setProfileOpen={setProfileOpen} />
      )}

      {/* Navbar */}
      <nav className="w-full bg-linear-to-r from-blue-950 via-slate-900 to-blue-950 text-white border-b border-blue-500/10 shrink-0">
        <div className="max-w-full px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Brand */}
            <div className="flex items-center gap-3 shrink-0">
              <Link to={"/"}>
                <img src="logo.png" className="text-blue-400 size-6 shrink-0" />
              </Link>

              <div>
                <p className="font-semibold text-[13px] tracking-wide">
                  Peace Meet
                </p>
                <p className="text-[10px] text-blue-300/50 font-medium">
                  Meeting Platform
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {items.map((item, i) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={i}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150 relative ${
                      active
                        ? "bg-blue-500/15 text-blue-300"
                        : "text-slate-300 hover:text-white hover:bg-blue-500/5"
                    }`}
                  >
                    <item.icon
                      className={`w-[17px] h-[17px] shrink-0 ${
                        active ? "text-blue-300" : "text-slate-400"
                      }`}
                    />

                    <span>{item.name}</span>

                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-blue-500" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* User Profile - Desktop */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {user?.name && (
                <button
                  onClick={() => setProfileOpen(true)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-blue-500/5 border border-blue-500/10 hover:bg-blue-500/10 hover:border-blue-400/20 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-950 flex items-center justify-center ring-1 ring-blue-400/10 shrink-0">
                    <span className="text-blue-300 text-xs font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div className="max-w-32">
                    <p className="text-[12px] font-medium text-slate-200 truncate">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-blue-300/50">
                      {user.role === "admin" ? "Admin" : "Member"}
                    </p>
                  </div>
                </button>
              )}

              {/* Logout */}
              <button
                onClick={() => setLogoutOpen(true)}
                title="Log Out"
                className="flex items-center gap-2 p-2.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/8 transition-all duration-150"
              >
                <LogOutIcon className="w-[17px] h-[17px]" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-blue-300 hover:text-white hover:bg-blue-500/10 transition-colors"
            >
              {mobileOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-blue-500/10 bg-blue-950">
            <div className="p-3 space-y-1">
              {items.map((item, i) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={i}
                    to={item.href}
                    className={`flex items-center gap-3 p-3 rounded-md text-[13px] font-medium transition-all duration-150 ${
                      active
                        ? "bg-blue-500/15 text-blue-300"
                        : "text-slate-300 hover:text-white hover:bg-blue-500/5"
                    }`}
                  >
                    <item.icon
                      className={`w-[17px] h-[17px] shrink-0 ${
                        active ? "text-blue-300" : "text-slate-400"
                      }`}
                    />

                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile User Profile */}
            {user?.name && (
              <div className="mx-3 mb-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-950 flex items-center justify-center ring-1 ring-blue-400/10 shrink-0">
                    <span className="text-blue-300 text-xs font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-slate-200 truncate">
                      {user.name}
                    </p>
                    <p className="text-[11px] text-blue-300/50">
                      {user.role === "admin" ? "Admin" : "Member"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Logout */}
            <div className="p-3 border-t border-blue-500/10">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setLogoutOpen(true);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-md text-[13px] font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/8 transition-all duration-150"
              >
                <LogOutIcon className="w-[17px] h-[17px]" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
