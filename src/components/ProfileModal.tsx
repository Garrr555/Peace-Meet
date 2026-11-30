import {
  X,
  Mail,
  Phone,
  BriefcaseBusiness,
  Building2,
  Monitor,
  CalendarDays,
  Clock,
  Wallet,
  FileText,
} from "lucide-react";
import type { UserType } from "../types/type";
import formatDate from "../helpers/FormatDate";

interface ProfileModalProps {
  user: UserType;
  setProfileOpen: (open: boolean) => void;
}

const ProfileModal = ({ user, setProfileOpen }: ProfileModalProps) => {

  const formatSalary = (salary?: number) => {
    if (salary == null) return "-";

    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(salary);
  };

  const fullName = `${user.name ?? ""} ${user.lastName ?? ""}`.trim();

  const profileItems = [
    {
      icon: Mail,
      label: "Email",
      value: user.email || "-",
    },
    {
      icon: Phone,
      label: "Phone",
      value: user.phone || "-",
    },
    {
      icon: BriefcaseBusiness,
      label: "Department",
      value: user.department || "-",
    },
    {
      icon: Building2,
      label: "Divisi",
      value: user.divisi?.divisi || "-",
    },
    {
      icon: Monitor,
      label: "Platform",
      value: user.platform || "-",
    },
    {
      icon: Wallet,
      label: "Salary",
      value: formatSalary(user.salary),
    },
  ];

  return (
    <div
      onClick={() => setProfileOpen(false)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-linear-to-br from-blue-950 via-slate-900 to-slate-950 border border-blue-500/15 rounded-2xl shadow-2xl shadow-blue-950/40"
      >
        {/* Header */}
        <div className="relative p-5 sm:p-6 border-b border-blue-500/10">
          <button
            onClick={() => setProfileOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-4 pr-10">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-blue-300">
                {user.name?.charAt(0).toUpperCase() || "?"}
              </span>
            </div>

            <div className="min-w-0">
              <h2 className="text-xl font-semibold text-white truncate">
                {fullName || "-"}
              </h2>

              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-300 border border-blue-500/15">
                  {user.role || "-"}
                </span>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                    user.status?.toLowerCase() === "active"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15"
                      : "bg-slate-500/10 text-slate-400 border border-slate-500/15"
                  }`}
                >
                  {user.status || "Unknown"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
            <FileText className="size-5 text-blue-400 shrink-0 mt-0.5" />

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300/70 mb-2">
                About
              </p>

              <p className="text-sm text-slate-300 leading-relaxed">
                {user.bio || "Tidak ada bio."}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-300/60 mb-4">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profileItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white/3 border border-white/5 hover:border-blue-500/10 transition-colors"
              >
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <item.icon className="size-4 text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 mb-1">
                    {item.label}
                  </p>

                  <p className="text-sm text-slate-200 font-medium break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timestamps */}
        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-300/60 mb-4">
            Account Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/3 border border-white/5">
              <CalendarDays className="size-4 text-blue-400 mt-0.5 shrink-0" />

              <div>
                <p className="text-[11px] text-slate-500 mb-1">Created At</p>

                <p className="text-sm text-slate-300">
                  {formatDate(user.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/3 border border-white/5">
              <Clock className="size-4 text-blue-400 mt-0.5 shrink-0" />

              <div>
                <p className="text-[11px] text-slate-500 mb-1">Last Updated</p>

                <p className="text-sm text-slate-300">
                  {formatDate(user.updatedAt)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
