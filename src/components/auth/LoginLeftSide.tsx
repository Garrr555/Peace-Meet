const LoginLeftSide = () => {
  return (
    <div className="hidden md:flex w-1/2 bg-linear-to-br from-blue-950 via-slate-900 to-blue-950 relative border-r border-blue-500/10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-30 -right-30 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start justify-center p-12 lg:p-20 w-full h-full">
        <h1 className="text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">
          <span className="block text-blue-400 uppercase text-5xl lg:text-6xl font-semibold tracking-wide mb-2">
            Peace Meet
          </span>
          Meeting Platform
        </h1>

        <p className="text-slate-300/70 text-lg max-w-md leading-relaxed">
          Simplify team collaboration, manage meetings, and keep your workplace
          connected with one centralized platform.
        </p>

        {/* Decorative Accent */}
        <div className="mt-8 flex items-center gap-3">
          <div className="h-1 w-12 rounded-full bg-blue-500" />
          <div className="h-1 w-4 rounded-full bg-blue-400/40" />
          <div className="h-1 w-2 rounded-full bg-blue-400/20" />
        </div>
      </div>
    </div>
  );
};

export default LoginLeftSide;
