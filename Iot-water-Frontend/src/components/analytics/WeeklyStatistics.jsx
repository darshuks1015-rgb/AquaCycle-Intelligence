import { motion } from "framer-motion";
import {
  CalendarDays,
  Thermometer,
  Droplets,
  FlaskConical,
  Waves,
  Database,
  Clock,
} from "lucide-react";

import useAnalytics from "@/hooks/useAnalytics";

export default function WeeklyStatistics() {

  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="rounded-3xl border bg-white p-6 shadow-xl">
        Loading Weekly Statistics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border bg-white p-6 shadow-xl text-red-500">
        Failed to load statistics.
      </div>
    );
  }

  const avg = (key) =>
    (
      data.reduce((sum, item) => sum + item[key], 0) /
      data.length
    ).toFixed(2);

  const max = (key) =>
    Math.max(...data.map((item) => item[key]));

  const min = (key) =>
    Math.min(...data.map((item) => item[key]));

  const latest = data[data.length - 1];

  const stats = [

    {
      title: "Highest Temperature",
      value: `${max("temperature")} °C`,
      icon: Thermometer,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },

    {
      title: "Lowest Temperature",
      value: `${min("temperature")} °C`,
      icon: Thermometer,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },

    {
      title: "Average Humidity",
      value: `${avg("humidity")} %`,
      icon: Droplets,
      color: "text-cyan-600",
      bg: "bg-cyan-100",
    },

    {
      title: "Average pH",
      value: avg("ph"),
      icon: FlaskConical,
      color: "text-violet-600",
      bg: "bg-violet-100",
    },

    {
      title: "Average TDS",
      value: `${avg("tds")} ppm`,
      icon: Waves,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },

    {
      title: "Total Readings",
      value: data.length,
      icon: Database,
      color: "text-green-600",
      bg: "bg-green-100",
    },

    {
      title: "Latest Reading",
      value: new Date(latest.createdAt).toLocaleTimeString(),
      icon: Clock,
      color: "text-pink-600",
      bg: "bg-pink-100",
    },

    {
      title: "Monitoring",
      value: "24 / 7",
      icon: CalendarDays,
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },

  ];

  return (

    <motion.div

      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}

      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"

    >

      <h2 className="mb-8 text-3xl font-bold">

        Weekly Statistics

      </h2>

      <div className="grid gap-5 sm:grid-cols-2">

        {

          stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div

                key={index}

                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}

                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 shadow-sm"

              >

                <div
                  className={`rounded-xl p-3 ${item.bg}`}
                >

                  <Icon
                    className={item.color}
                    size={26}
                  />

                </div>

                <div>

                  <p className="text-sm text-slate-500">

                    {item.title}

                  </p>

                  <h3 className="text-xl font-bold">

                    {item.value}

                  </h3>

                </div>

              </motion.div>

            );

          })

        }

      </div>

    </motion.div>

  );

}