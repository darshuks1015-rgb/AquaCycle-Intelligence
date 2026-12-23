import { motion } from "framer-motion";
import { Waves } from "lucide-react";

import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

import useAnalytics from "@/hooks/useAnalytics";

export default function TDSChart() {

  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        Loading TDS Gauge...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6 shadow-xl text-red-500">
        Failed to load TDS Gauge.
      </div>
    );
  }

  const latest = data[data.length - 1];

  const tds = latest.tds;

  // Percentage for gauge (0–1500 ppm scale)

  const percentage = Math.min((tds / 1500) * 100, 100);

  let status = "Excellent";
  let color = "#22C55E";

  if (tds > 300) {
    status = "Good";
    color = "#3B82F6";
  }

  if (tds > 600) {
    status = "Moderate";
    color = "#F59E0B";
  }

  if (tds > 1000) {
    status = "Poor";
    color = "#EF4444";
  }

  const chartData = [
    {
      name: "TDS",
      value: percentage,
      fill: color,
    },
  ];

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

          <div
            className="rounded-2xl p-3 text-white shadow-lg"
            style={{ background: color }}
          >

            <Waves size={28} />

          </div>

          <div>

            <h2 className="text-2xl font-bold">

              TDS Gauge

            </h2>

            <p className="text-slate-500">

              Total Dissolved Solids

            </p>

          </div>

        </div>

        <span
          className="rounded-full px-3 py-1 text-sm font-semibold text-white"
          style={{ background: color }}
        >

          {status}

        </span>

      </div>

      {/* Gauge */}

      <div className="relative h-[280px]">

        <ResponsiveContainer width="100%" height="100%">

          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={chartData}
            startAngle={90}
            endAngle={-270}
            barSize={18}
          >

            <RadialBar
              background
              dataKey="value"
              cornerRadius={20}
            />

          </RadialBarChart>

        </ResponsiveContainer>

        {/* Center Value */}

        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <h2
            className="text-5xl font-bold"
            style={{ color }}
          >
            {tds}
          </h2>

          <p className="text-slate-500">

            ppm

          </p>

          <p
            className="mt-2 text-lg font-semibold"
            style={{ color }}
          >

            {status}

          </p>

        </div>

      </div>

      {/* Information */}

      <div className="mt-6 grid grid-cols-3 gap-3">

        <div className="rounded-xl bg-green-50 p-3 text-center">

          <p className="text-xs text-slate-500">

            Excellent

          </p>

          <p className="font-bold text-green-600">

            0–300

          </p>

        </div>

        <div className="rounded-xl bg-blue-50 p-3 text-center">

          <p className="text-xs text-slate-500">

            Good

          </p>

          <p className="font-bold text-blue-600">

            301–600

          </p>

        </div>

        <div className="rounded-xl bg-orange-50 p-3 text-center">

          <p className="text-xs text-slate-500">

            Poor

          </p>

          <p className="font-bold text-orange-600">

            600+

          </p>

        </div>

      </div>

    </motion.div>

  );

}