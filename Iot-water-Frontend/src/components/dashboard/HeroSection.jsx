import { motion } from "framer-motion";
import {
    Cpu,
    Database,
    Bot,
    Wifi,
    Calendar,
    Clock,
} from "lucide-react";

export default function HeroSection() {
    const today = new Date();

    const date = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const time = today.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const systems = [
        {
            icon: Wifi,
            label: "ESP32 Connected",
        },
        {
            icon: Cpu,
            label: "Backend Online",
        },
        {
            icon: Database,
            label: "MongoDB Synced",
        },
        {
            icon: Bot,
            label: "Gemini Ready",
        },
    ];

    return (
        <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 p-8 text-white shadow-xl"
        >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                {/* Left */}

                <div>

                    <p className="text-lg font-medium opacity-90">
                        👋 Welcome Back
                    </p>

                    <h1 className="mt-2 text-5xl font-bold">
                        AquaSense AI
                    </h1>

                    <p className="mt-3 max-w-xl text-lg opacity-90">
                        Real-Time Water Quality Monitoring &
                        AI Decision Support System
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">

                        {systems.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur"
                                >
                                    <Icon size={18} />

                                    <span className="text-sm">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}

                    </div>

                </div>

                {/* Right */}

                <div className="rounded-2xl bg-white/15 p-6 backdrop-blur">

                    <div className="flex items-center gap-3">

                        <Calendar />

                        <span>{date}</span>

                    </div>

                    <div className="mt-5 flex items-center gap-3">

                        <Clock />

                        <span className="text-3xl font-bold">
                            {time}
                        </span>

                    </div>

                    <div className="mt-6 flex items-center gap-2">

                        <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></div>

                        <span className="font-medium">
                            Live Monitoring
                        </span>

                    </div>

                </div>

            </div>
        </motion.section>
    );
}