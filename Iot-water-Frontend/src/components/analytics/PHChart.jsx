import { motion } from "framer-motion";
import { FlaskConical } from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

import useAnalytics from "@/hooks/useAnalytics";

export default function PHChart() {

  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        Loading pH Chart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6 shadow-xl text-red-500">
        Failed to load pH Chart.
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
      ph: item.ph,
    }));

  const avg = (
    chartData.reduce((sum, item) => sum + item.ph, 0) /
    chartData.length
  ).toFixed(2);

  const max = Math.max(...chartData.map((d) => d.ph));

  const min = Math.min(...chartData.map((d) => d.ph));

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

          <div className="rounded-2xl bg-violet-500 p-3 text-white shadow-lg">

            <FlaskConical size={28} />

          </div>

          <div>

            <h2 className="text-2xl font-bold">
              pH Level
            </h2>

            <p className="text-slate-500">
              Water acidity trend
            </p>

          </div>

        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">

          LIVE

        </span>

      </div>

      {/* Stats */}

      <div className="mb-6 grid grid-cols-3 gap-4">

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">

            Average

          </p>

          <h3 className="mt-2 text-2xl font-bold text-violet-600">

            {avg}

          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">

            Maximum

          </p>

          <h3 className="mt-2 text-2xl font-bold text-red-500">

            {max}

          </h3>

        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-center">

          <p className="text-xs uppercase text-slate-500">

            Minimum

          </p>

          <h3 className="mt-2 text-2xl font-bold text-green-600">

            {min}

          </h3>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[260px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={chartData}>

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

            <Bar
              dataKey="ph"
              radius={[10, 10, 0, 0]}
            >

              {chartData.map((entry, index) => (

                <Cell
                  key={index}
                  fill={
                    entry.ph < 6.5
                      ? "#EF4444"
                      : entry.ph <= 8.5
                      ? "#8B5CF6"
                      : "#F59E0B"
                  }
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </motion.div>

  );

}