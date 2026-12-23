import { useNavigate } from "react-router-dom";
import { Droplets, Activity, Brain, ArrowRight } from "lucide-react";

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-400/10 blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6">

                {/* Navbar */}
                <header className="flex items-center justify-between py-7">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 ring-1 ring-cyan-300/30">
                            <Droplets className="text-cyan-300" size={25} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold tracking-wide">
                                AquaCycle
                            </h1>

                            <p className="text-xs text-slate-400">
                                Intelligent Water Management
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate("/login")}
                        className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:bg-white/10"
                    >
                        Login
                    </button>
                </header>

                {/* Hero */}
                <main className="flex flex-1 items-center py-16">
                    <div className="grid w-full items-center gap-16 lg:grid-cols-2">

                        {/* Left */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                                <Activity size={16} />
                                Real-Time Water Intelligence
                            </div>

                            <h2 className="max-w-3xl text-5xl font-bold leading-tight sm:text-6xl">
                                Turn Every Drop Into
                                <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-teal-300 bg-clip-text text-transparent">
                                    Intelligent Water.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                                AquaCycle monitors water quality, analyzes sensor data with AI,
                                and helps make smarter decisions about water reuse and routing.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <button
                                    onClick={() => navigate("/login")}
                                    className="group flex items-center gap-3 rounded-2xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:bg-cyan-300"
                                >
                                    Get Started

                                    <ArrowRight
                                        size={19}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </button>

                                <button
                                    onClick={() => navigate("/login")}
                                    className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur-md transition hover:bg-white/10"
                                >
                                    Explore Dashboard
                                </button>
                            </div>
                        </div>

                        {/* Right */}
                        <div className="relative">
                            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">

                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-400">
                                            AquaCycle Intelligence
                                        </p>

                                        <h3 className="mt-1 text-xl font-semibold">
                                            Water System Overview
                                        </h3>
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                                        <Brain className="text-cyan-300" size={21} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">

                                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                        <p className="text-sm text-slate-400">
                                            Water Quality
                                        </p>
                                        <p className="mt-3 text-3xl font-bold text-cyan-300">
                                            Good
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            AI evaluated
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                        <p className="text-sm text-slate-400">
                                            System
                                        </p>
                                        <p className="mt-3 text-3xl font-bold text-emerald-300">
                                            Online
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            ESP32 connected
                                        </p>
                                    </div>

                                    <div className="col-span-2 rounded-2xl border border-cyan-300/10 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 p-5">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-slate-400">
                                                    Smart Recommendation
                                                </p>

                                                <p className="mt-2 font-medium">
                                                    Optimize water reuse based on live quality data.
                                                </p>
                                            </div>

                                            <Droplets
                                                size={32}
                                                className="text-cyan-300"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </main>

                {/* Footer */}
                <footer className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
                    AquaCycle Intelligence • Smart Water Monitoring & AI Decision Support
                </footer>

            </div>
        </div>
    );
}