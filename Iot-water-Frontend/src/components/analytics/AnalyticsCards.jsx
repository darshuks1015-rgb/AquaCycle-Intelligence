import useAnalytics from "@/hooks/useAnalytics";

export default function AnalyticsCards() {

  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="text-center py-10">
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 py-10">
        Failed to load analytics.
      </div>
    );
  }

  const average = (arr, key) =>
    (
      arr.reduce((sum, item) => sum + item[key], 0) / arr.length
    ).toFixed(1);

  const max = (arr, key) =>
    Math.max(...arr.map((item) => item[key]));

  const min = (arr, key) =>
    Math.min(...arr.map((item) => item[key]));

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <div className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-slate-500">Average Temperature</p>
        <h2 className="mt-3 text-4xl font-bold">
          {average(data, "temperature")}°C
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Max: {max(data, "temperature")}°C | Min: {min(data, "temperature")}°C
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-slate-500">Average Humidity</p>
        <h2 className="mt-3 text-4xl font-bold">
          {average(data, "humidity")}%
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Max: {max(data, "humidity")}% | Min: {min(data, "humidity")}%
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-slate-500">Average pH</p>
        <h2 className="mt-3 text-4xl font-bold">
          {average(data, "ph")}
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Max: {max(data, "ph")} | Min: {min(data, "ph")}
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-slate-500">Average TDS</p>
        <h2 className="mt-3 text-4xl font-bold">
          {average(data, "tds")} ppm
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Max: {max(data, "tds")} | Min: {min(data, "tds")}
        </p>
      </div>

    </div>
  );
}