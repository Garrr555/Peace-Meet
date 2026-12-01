import {
  ArrowRight,
  Video,
  Users,
  MessageSquare,
  ShieldCheck,
  Monitor,
  Calendar,
  LogIn,
  LayoutDashboard,
  Menu,
  X,
  Zap,
  Globe,
  Mic,
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { useAuthStore } from "../store/auth.store";

const features = [
  {
    icon: Video,
    title: "Video Meeting",
    description:
      "Mulai meeting online dengan kualitas video dan audio yang jernih untuk komunikasi yang lebih efektif.",
  },
  {
    icon: Monitor,
    title: "Screen Sharing",
    description:
      "Bagikan layar, presentasi, atau pekerjaan secara langsung untuk mempermudah kolaborasi.",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description:
      "Berkomunikasi melalui chat selama meeting untuk berbagi informasi dan berdiskusi.",
  },
  {
    icon: Users,
    title: "Kolaborasi Tim",
    description:
      "Hubungkan anggota tim, rekan kerja, dan peserta meeting dalam satu platform.",
  },
  {
    icon: ShieldCheck,
    title: "Meeting Privat",
    description:
      "Meeting dengan sistem akses yang dirancang untuk menjaga privasi dan keamanan.",
  },
  {
    icon: Calendar,
    title: "Meeting Fleksibel",
    description:
      "Buat room meeting dan bagikan link agar peserta dapat bergabung dengan mudah.",
  },
];

const LandingPage = () => {
  const { user } = useAuthStore();
  const [mobileMenu, setMobileMenu] = useState(false);
  const dashboardLink = "/portal";

  return (
    <div className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-display {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      {/* Navbar */}
      <header className="sticky inset-x-0 top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center">
              <img src={"logo.png"} />
            </div>

            <span className="font-display text-lg font-extrabold tracking-tight">
              Peace <span className="text-blue-600">Meet</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Features
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              About
            </a>
          </div>

          <div className="hidden md:block">
            <Link
              to={dashboardLink}
              className="inline-flex items-center gap-2 bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              {user ? "Dashboard" : "Sign In"}
              {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
            </Link>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-9 w-9 items-center justify-center border border-blue-100 text-slate-700 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {mobileMenu && (
          <div className="border-t border-blue-100 bg-white px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-medium text-slate-600">
              <a onClick={() => setMobileMenu(false)} href="#home">
                Home
              </a>

              <a onClick={() => setMobileMenu(false)} href="#features">
                Features
              </a>

              <a onClick={() => setMobileMenu(false)} href="#about">
                About
              </a>

              <Link
                to={dashboardLink}
                className="flex items-center justify-center gap-2 rounded-sm bg-blue-600 px-5 py-3 font-semibold text-white"
              >
                {user ? "Dashboard" : "Sign In"}
                {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24"
        >
          <div className="pointer-events-none absolute -right-40 -top-20 h-[500px] w-[500px] rounded-full bg-blue-100/70 blur-3xl" />

          <div className="pointer-events-none absolute -left-40 top-80 h-[350px] w-[350px] rounded-full bg-sky-100/50 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28">
            {/* Hero Content */}
            <div>
              <h1 className="font-display mt-6 max-w-2xl text-[42px] font-extrabold leading-[1.12] tracking-tight sm:text-[54px] lg:text-[64px]">
                Bring people together,
                <span className="text-blue-600"> wherever they are.</span>
              </h1>

              <p className="mt-6 max-w-lg text-[16px] leading-8 text-slate-600">
                Satu platform untuk meeting online, diskusi, dan kolaborasi.
                Terhubung dengan tim dan teman kapan saja, dari mana saja.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={dashboardLink}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-blue-600 px-7 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Start Meeting
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-sm font-bold text-blue-700">
                    A
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-sky-100 text-sm font-bold text-sky-700">
                    B
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-sm font-bold text-indigo-700">
                    C
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-sm font-bold text-white">
                    +
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Connect with your team
                  </p>
                  <p className="text-xs text-slate-500">
                    Collaboration made simple
                  </p>
                </div>
              </div>
            </div>

            {/* Meeting Visual */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[560px]"
            >
              {/* Background Decor */}
              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-3xl bg-blue-100" />
              <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-sky-100" />

              {/* Meeting Window */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_80px_-20px_rgba(37,99,235,0.25)]">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Video size={16} />
                    </div>

                    <span className="font-display text-sm font-bold">
                      Peace Meet
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    <span className="text-xs font-medium text-slate-500">
                      Live meeting
                    </span>
                  </div>
                </div>

                {/* Participants */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 sm:p-5">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold text-white backdrop-blur-md">
                      A
                    </div>

                    <div className="absolute bottom-3 left-3 rounded-lg bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Alex
                    </div>

                    <div className="absolute bottom-3 right-3 rounded-full bg-white/20 p-1.5 text-white">
                      <Mic size={13} />
                    </div>
                  </div>

                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-400 to-indigo-700">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold text-white backdrop-blur-md">
                      S
                    </div>

                    <div className="absolute bottom-3 left-3 rounded-lg bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Sarah
                    </div>
                  </div>

                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-700">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold text-white backdrop-blur-md">
                      J
                    </div>

                    <div className="absolute bottom-3 left-3 rounded-lg bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      John
                    </div>
                  </div>

                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-400 to-purple-700">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold text-white backdrop-blur-md">
                      M
                    </div>

                    <div className="absolute bottom-3 left-3 rounded-lg bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Michael
                    </div>
                  </div>
                </div>

                {/* Meeting Controls */}
                <div className="flex items-center justify-center gap-3 border-t border-slate-100 px-5 py-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <Mic size={18} />
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <Video size={18} />
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <Monitor size={18} />
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <MessageSquare size={18} />
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600">
                    <ArrowRight size={18} className="rotate-135" />
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -left-5 top-10 hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Users size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Participants</p>
                    <p className="font-display text-lg font-bold text-slate-900">
                      4 people
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-5 -right-4 hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Connection</p>
                    <p className="text-sm font-bold text-slate-900">
                      Secure & Stable
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-t border-blue-100 bg-slate-50 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Features
              </span>

              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Everything you need for better meetings
              </h2>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group rounded-sm border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <h3 className="font-display mt-6 text-lg font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Why Peace Meet?
              </span>

              <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Meetings shouldn't be complicated.
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-600">
                Kami percaya komunikasi yang baik dimulai dari platform yang
                sederhana. Tanpa proses yang rumit, tanpa hambatan yang tidak
                perlu. Cukup buat meeting dan bagikan link kepada peserta.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Zap size={18} />
                  </div>

                  <div>
                    <h3 className="font-semibold">Quick & Easy</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Buat meeting dan mulai berkomunikasi tanpa proses yang
                      berbelit-belit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Globe size={18} />
                  </div>

                  <div>
                    <h3 className="font-semibold">Connect Anywhere</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Terhubung dari berbagai tempat selama kamu memiliki
                      koneksi internet.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Users size={18} />
                  </div>

                  <div>
                    <h3 className="font-semibold">Built for Collaboration</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Dirancang untuk membantu tim, komunitas, dan individu
                      bekerja bersama.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Visual */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 p-8 text-white sm:p-10">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                    <Video size={26} />
                  </div>

                  <h3 className="font-display mt-8 text-3xl font-extrabold">
                    One platform.
                    <br />
                    Endless connections.
                  </h3>

                  <p className="mt-5 max-w-sm leading-7 text-blue-100">
                    Membuat komunikasi lebih dekat, kolaborasi lebih mudah, dan
                    meeting lebih produktif.
                  </p>

                  <div className="mt-10 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <Users size={20} />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <MessageSquare size={20} />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <Monitor size={20} />
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <ShieldCheck size={20} />
                    </div>
                  </div>

                  <div className="mt-10 border-t border-white/20 pt-6">
                    <p className="text-xs font-medium uppercase tracking-widest text-blue-200">
                      Peace Meet
                    </p>

                    <p className="mt-2 text-sm text-white/80">
                      Connect. Collaborate. Create.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-blue-600 px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-500 blur-3xl" />

          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-500/50 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
              <Video size={26} />
            </div>

            <h2 className="font-display mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Ready to connect?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-blue-100">
              Mulai meeting, hubungkan tim, dan buat kolaborasi menjadi lebih
              mudah dengan Peace Meet.
            </p>

            <Link
              to={dashboardLink}
              className="group mt-9 inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 font-semibold text-blue-700 shadow-xl transition hover:bg-blue-50"
            >
              {user ? "Go to Dashboard" : "Get Started"}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-blue-100 bg-white px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center">
              <img src={"logo.png"} />
            </div>

            <span className="font-display font-extrabold">
              Peace <span className="text-blue-600">Meet</span>
            </span>
          </Link>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Peace Meet
          </p>

          <p className="text-xs font-medium text-slate-500">
            Connect. Collaborate. Create.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
