import useSensorHistory from "@/hooks/useSensorHistory";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function ChartsSection() {

  const { data, isLoading, error } = useSensorHistory();

  if (isLoading) {
    return (
      <section className="mt-10 rounded-3xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-bold">Loading Chart...</h2>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-10 rounded-3xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-red-500">
          Failed to load chart data
        </h2>
      </section>
    );
  }

  const chartData = data
    ?.slice()
    .reverse()
    .map((item) => ({
      time: new Date(item.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperature: item.temperature,
      humidity: item.humidity,
      ph: item.ph,
      tds: item.tds,
    }));

  return (
    <section className="mt-10 rounded-3xl bg-white p-8 shadow-lg">

      <div className="mb-8">

        <h2 className="text-3xl font-bold">
          Live Sensor Trends
        </h2>

        <p className="mt-2 text-slate-500">
          Last 50 sensor readings
        </p>

      </div>

      <div className="h-[450px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="time" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#2563EB"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#06B6D4"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="ph"
              stroke="#9333EA"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="tds"
              stroke="#F97316"
              strokeWidth={3}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </section>
  );
}