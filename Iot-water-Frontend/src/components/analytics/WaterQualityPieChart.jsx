import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";

import useAnalytics from "@/hooks/useAnalytics";

export default function WaterQualityPieChart() {

  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border bg-white p-6 shadow-xl">
        Loading Water Quality...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border bg-white p-6 text-red-500 shadow-xl">
        Failed to load Water Quality.
      </div>
    );
  }

  let excellent = 0;
  let good = 0;
  let moderate = 0;
  let poor = 0;

  data.forEach((item) => {

    const { ph, tds } = item;

    if (
      ph >= 6.5 &&
      ph <= 8.5 &&
      tds <= 300
    ) {
      excellent++;
    }

    else if (
      ph >= 6 &&
      ph <= 9 &&
      tds <= 600
    ) {
      good++;
    }

    else if (tds <= 1000) {
      moderate++;
    }

    else {
      poor++;
    }

  });

  const pieData = [

    {
      name: "Excellent",
      value: excellent,
      color: "#22C55E",
    },

    {
      name: "Good",
      value: good,
      color: "#3B82F6",
    },

    {
      name: "Moderate",
      value: moderate,
      color: "#F59E0B",
    },

    {
      name: "Poor",
      value: poor,
      color: "#EF4444",
    },

  ];

  return (

    <motion.div

      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}

      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"

    >

      {/* Header */}

      <div className="mb-6 flex items-center gap-4">

        <div className="rounded-2xl bg-pink-500 p-3 text-white">

          <PieChartIcon size={28} />

        </div>

        <div>

          <h2 className="text-2xl font-bold">

            Water Quality Distribution

          </h2>

          <p className="text-slate-500">

            Distribution of historical readings

          </p>

        </div>

      </div>

      {/* Pie Chart */}

      <div className="h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie

              data={pieData}

              cx="50%"

              cy="50%"

              outerRadius={110}

              innerRadius={55}

              dataKey="value"

              paddingAngle={4}

            >

              {

                pieData.map((entry, index) => (

                  <Cell

                    key={index}

                    fill={entry.color}

                  />

                ))

              }

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

      {/* Bottom Statistics */}

      <div className="mt-4 grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-green-50 p-4">

          <p className="text-sm text-slate-500">

            Excellent

          </p>

          <h3 className="text-2xl font-bold text-green-600">

            {excellent}

          </h3>

        </div>

        <div className="rounded-xl bg-blue-50 p-4">

          <p className="text-sm text-slate-500">

            Good

          </p>

          <h3 className="text-2xl font-bold text-blue-600">

            {good}

          </h3>

        </div>

        <div className="rounded-xl bg-yellow-50 p-4">

          <p className="text-sm text-slate-500">

            Moderate

          </p>

          <h3 className="text-2xl font-bold text-yellow-600">

            {moderate}

          </h3>

        </div>

        <div className="rounded-xl bg-red-50 p-4">

          <p className="text-sm text-slate-500">

            Poor

          </p>

          <h3 className="text-2xl font-bold text-red-600">

            {poor}

          </h3>

        </div>

      </div>

    </motion.div>

  );

}