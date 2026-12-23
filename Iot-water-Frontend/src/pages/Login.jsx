import { useNavigate } from "react-router-dom";
import { Droplets, Mail, Phone, ArrowLeft } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

        {/* Background glow */}
        <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative z-10 w-full max-w-md">

          {/* Back */}
          <button
            onClick={() => navigate("/")}
            className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          {/* Card */}
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

            {/* Logo */}
            <div className="mb-8 text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 ring-1 ring-cyan-300/20">
                <Droplets className="text-cyan-300" size={28} />
              </div>

              <h1 className="text-3xl font-bold">
                Welcome to AquaCycle
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Access your intelligent water monitoring system
              </p>

            </div>

            {/* Input */}
            <div className="mb-4">
              <label className="mb-2 block text-sm text-slate-300">
                Email or Mobile Number
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
                <Mail size={18} className="text-slate-500" />

                <input
                  type="text"
                  placeholder="Enter email or mobile number"
                  className="w-full bg-transparent py-3.5 text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="mb-2 block text-sm text-slate-300">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
              />
            </div>

            {/* Login */}
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full rounded-xl bg-cyan-400 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Login
            </button>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-slate-500">OR</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Guest */}
            <button
              onClick={() => navigate("/dashboard")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3.5 font-medium transition hover:bg-white/10"
            >
              Continue as Guest
            </button>

            <p className="mt-6 text-center text-xs text-slate-500">
              Guest access provides limited monitoring features.
            </p>

          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-slate-600">
            AquaCycle Intelligence • Smart Water Management
          </p>

        </div>
      </div>
    </div>
  );
}