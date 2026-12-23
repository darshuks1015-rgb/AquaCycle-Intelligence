import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Thermometer } from "lucide-react";
import useAnalytics from "@/hooks/useAnalytics";

export default function TemperatureChart() {
  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
        Loading Temperature Chart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6 text-red-500 shadow-lg">
        Failed to load chart.
      </div>
    );
  }

  const chartData = data
    .slice()
    .reverse()
    .map((item) => ({
      time: new Date(item.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperature: item.temperature,
    }));

  const avg =
    (
      chartData.reduce((a, b) => a + b.temperature, 0) /
      chartData.length
    ).toFixed(1);

  const max = Math.max(...chartData.map((d) => d.temperature));

  const min = Math.min(...chartData.map((d) => d.temperature));

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
    >
      {/* Header */}

      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-blue-500 p-3 text-white shadow-lg">
            <Thermometer size={28} />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Temperature
            </h2>

            <p className="text-slate-500">
              Live temperature trend
            </p>

          </div>

        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          LIVE
        </span>

      </div>

      {/* Stats */}

      <div className="mb-6 grid grid-cols-3 gap-4">

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Average
          </p>

          <h3 className="mt-2 text-2xl font-bold text-blue-600">
            {avg}°
          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Max
          </p>

          <h3 className="mt-2 text-2xl font-bold text-red-500">
            {max}°
          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Min
          </p>

          <h3 className="mt-2 text-2xl font-bold text-green-600">
            {min}°
          </h3>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[260px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={chartData}>

            <defs>

              <linearGradient
                id="tempGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#3B82F6"
                  stopOpacity={0.5}
                />

                <stop
                  offset="95%"
                  stopColor="#3B82F6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              tick={{ fontSize: 12 }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="temperature"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#tempGradient)"
              dot={{
                r: 4,
                fill: "#2563EB",
              }}
              activeDot={{
                r: 7,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </motion.div>
  );
}