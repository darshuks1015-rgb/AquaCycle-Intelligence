import { motion } from "framer-motion";
import { Droplets } from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import useAnalytics from "@/hooks/useAnalytics";

export default function HumidityChart() {
  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        Loading Humidity Chart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6 shadow-xl text-red-500">
        Failed to load Humidity Chart.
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
      humidity: item.humidity,
    }));

  const avg = (
    chartData.reduce((sum, item) => sum + item.humidity, 0) /
    chartData.length
  ).toFixed(1);

  const max = Math.max(...chartData.map((d) => d.humidity));

  const min = Math.min(...chartData.map((d) => d.humidity));

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -5,
        transition: { duration: 0.2 },
      }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
    >
      {/* Header */}

      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-cyan-500 p-3 text-white shadow-lg">
            <Droplets size={28} />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Humidity
            </h2>

            <p className="text-slate-500">
              Live humidity monitoring
            </p>

          </div>

        </div>

        <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">
          LIVE
        </span>

      </div>

      {/* Stats */}

      <div className="mb-6 grid grid-cols-3 gap-4">

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Average
          </p>

          <h3 className="mt-2 text-2xl font-bold text-cyan-600">
            {avg}%
          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Maximum
          </p>

          <h3 className="mt-2 text-2xl font-bold text-red-500">
            {max}%
          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">
            Minimum
          </p>

          <h3 className="mt-2 text-2xl font-bold text-green-600">
            {min}%
          </h3>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[260px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={chartData}>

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

            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#06B6D4"
              strokeWidth={4}
              dot={{
                r: 4,
                fill: "#06B6D4",
              }}
              activeDot={{
                r: 7,
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </motion.div>
  );
}