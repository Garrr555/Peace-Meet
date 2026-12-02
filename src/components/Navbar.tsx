/* eslint-disable react-hooks/set-state-in-effect */
import { Link, useLocation } from "react-router";
import { useAuthStore } from "../store/auth.store";
import { useEffect, useState } from "react";
import { LogOutIcon, MenuIcon, XIcon } from "lucide-react";

import { navItems } from "../data/navItems";

import ProfileModal from "./ProfileModal";
import LogoutModal from "./auth/LogoutModal";

const Navbar = () => {
  const { pathname } = useLocation();
  const { user } = useAuthStore();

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
      <nav className="w-full shrink-0 border-b border-blue-100 bg-white text-slate-900">
        <div className="max-w-full px-4 lg:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand */}
            <div className="flex shrink-0 items-center gap-3">
              <Link to="/">
                <img
                  src="logo.png"
                  className="size-7 shrink-0"
                  alt="Peace Meet Logo"
                />
              </Link>

              <div>
                <p className="text-[13px] font-bold tracking-wide text-slate-900">
                  Peace <span className="text-blue-600">Meet</span>
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Meeting Platform
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
              {items.map((item, i) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={i}
                    to={item.href}
                    className={`relative flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    <item.icon
                      className={`h-[17px] w-[17px] shrink-0 ${
                        active ? "text-blue-600" : "text-slate-400"
                      }`}
                    />

                    <span>{item.name}</span>

                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-blue-600" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* User Profile - Desktop */}
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              {user?.name && (
                <button
                  onClick={() => setProfileOpen(true)}
                  className="cursor-pointer flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition-all hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                    <span className="text-xs font-semibold text-blue-600">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div className="max-w-32">
                    <p className="truncate text-[12px] font-semibold text-slate-800">
                      {user.name}
                    </p>
                    <p className="text-[10px] font-medium text-blue-600">
                      {user.role === "admin" ? "Admin" : "Member"}
                    </p>
                  </div>
                </button>
              )}

              {/* Logout */}
              <button
                onClick={() => setLogoutOpen(true)}
                title="Log Out"
                className="flex items-center gap-2 rounded-xl p-2.5 text-slate-400 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
              >
                <LogOutIcon className="h-[17px] w-[17px]" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600 lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-blue-100 bg-white lg:hidden">
            <div className="space-y-1 p-3">
              {items.map((item, i) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={i}
                    to={item.href}
                    className={`flex items-center gap-3 rounded-xl p-3 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    <item.icon
                      className={`h-[17px] w-[17px] shrink-0 ${
                        active ? "text-blue-600" : "text-slate-400"
                      }`}
                    />

                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile User Profile */}
            {user?.name && (
              <button
                onClick={() => setProfileOpen(true)}
                className="mx-3 mb-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3 flex w-full"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                    <span className="text-xs font-semibold text-blue-600">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-slate-800">
                      {user.name}
                    </p>
                    <p className="text-[11px] font-medium text-blue-600">
                      {user.role === "admin" ? "Admin" : "Member"}
                    </p>
                  </div>
                </div>
              </button>
            )}

            {/* Mobile Logout */}
            <div className="border-t border-blue-100 p-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setLogoutOpen(true);
                }}
                className="flex w-full items-center gap-3 rounded-xl p-3 text-[13px] font-medium text-slate-500 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
              >
                <LogOutIcon className="h-[17px] w-[17px]" />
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
