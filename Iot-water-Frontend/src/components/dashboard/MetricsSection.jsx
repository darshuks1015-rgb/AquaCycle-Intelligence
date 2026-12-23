import useLatestSensor from "@/hooks/useLatestSensor";
import {
    Thermometer,
    Droplets,
    FlaskConical,
    Waves,
} from "lucide-react";

export default function MetricsSection() {

    const { data, isLoading, error } = useLatestSensor();

    if (isLoading) {
        return (
            <div className="mt-8 rounded-3xl bg-white p-8 shadow-lg text-center">
                Loading latest sensor data...
            </div>
        );
    }

    if (error) {
        return (
            <div className="mt-8 rounded-3xl bg-red-50 p-8 shadow-lg text-center text-red-600">
                Failed to connect to backend.
            </div>
        );
    }

    return (


        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

            {/* Temperature */}

            <div className="rounded-3xl bg-white p-6 shadow-lg hover:shadow-xl transition">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500 text-white">
                    <Thermometer size={30} />
                </div>

                <p className="text-slate-500">Temperature</p>

                <h2 className="mt-3 text-4xl font-bold">
                    {data?.temperature}°C
                </h2>
                <div className="mt-5 flex justify-between">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                        Excellent
                    </span>

                    <span className="text-green-600 font-semibold">
                        +0.4°C
                    </span>
                </div>

            </div>

            {/* Humidity */}

            <div className="rounded-3xl bg-white p-6 shadow-lg hover:shadow-xl transition">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500 text-white">
                    <Droplets size={30} />
                </div>

                <p className="text-slate-500">Humidity</p>

                <h2 className="mt-3 text-4xl font-bold">
                    {data?.humidity}%
                </h2>

                <div className="mt-5 flex justify-between">
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm text-cyan-700">
                        Normal
                    </span>

                    <span className="text-green-600 font-semibold">
                        Stable
                    </span>
                </div>

            </div>

            {/* pH */}

            <div className="rounded-3xl bg-white p-6 shadow-lg hover:shadow-xl transition">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500 text-white">
                    <FlaskConical size={30} />
                </div>

                <p className="text-slate-500">pH</p>

                <h2 className="mt-3 text-4xl font-bold">
                    {data?.ph}
                </h2>

                <div className="mt-5 flex justify-between">
                    <span className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700">
                        Healthy
                    </span>

                    <span className="text-green-600 font-semibold">
                        Stable
                    </span>
                </div>

            </div>

            {/* TDS */}

            <div className="rounded-3xl bg-white p-6 shadow-lg hover:shadow-xl transition">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-white">
                    <Waves size={30} />
                </div>

                <p className="text-slate-500">TDS</p>

                <h2 className="mt-3 text-4xl font-bold">
                    {data?.tds} ppm
                </h2>

                <div className="mt-5 flex justify-between">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                        Excellent
                    </span>

                    <span className="text-green-600 font-semibold">
                        +12 ppm
                    </span>
                </div>
            </div>
        </div>
    );
}
