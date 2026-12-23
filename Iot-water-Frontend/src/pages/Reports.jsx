import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  RefreshCw,
  CalendarDays,
  Database,
  Thermometer,
  Droplets,
  Activity,
  Gauge,
  Clock,
} from "lucide-react";

import PageHeader from "@/components/common/PageHeader";
import useAnalytics from "@/hooks/useAnalytics";

const metrics = [
  { key: "temperature", label: "Temperature", unit: "°C", Icon: Thermometer },
  { key: "humidity", label: "Humidity", unit: "%", Icon: Droplets },
  { key: "ph", label: "pH Level", unit: "", Icon: Activity },
  { key: "tds", label: "TDS", unit: "ppm", Icon: Gauge },
];

function average(values) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function formatValue(value) {
  return value == null || !Number.isFinite(value)
    ? "—"
    : value.toFixed(2);
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function downloadCSV(rows, filename) {
  const csv = rows
    .map((row) =>
      row
        .map((value) => {
          const text = String(value ?? "");
          return '"' + text.replace(/"/g, '""') + '"';
        })
        .join(",")
    )
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export default function Reports() {
  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useAnalytics();

  const { readings, dailyData, startDate, endDate } = useMemo(() => {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 7);

    const filteredReadings = (Array.isArray(data) ? data : [])
      .filter((reading) => {
        const timestamp = new Date(reading.createdAt).getTime();

        return (
          Number.isFinite(timestamp) &&
          timestamp >= start.getTime() &&
          timestamp <= now.getTime()
        );
      })
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      );

    const groups = {};

    filteredReadings.forEach((reading) => {
      const date = new Date(reading.createdAt);

      const dayKey = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      if (!groups[dayKey]) {
        groups[dayKey] = {
          date: formatDate(reading.createdAt),
          timestamp: date.getTime(),
          count: 0,
          temperature: [],
          humidity: [],
          ph: [],
          tds: [],
        };
      }

      groups[dayKey].count++;

      metrics.forEach(({ key }) => {
        const rawValue = reading[key];

        if (
          rawValue !== null &&
          rawValue !== undefined &&
          rawValue !== ""
        ) {
          const value = Number(rawValue);

          if (Number.isFinite(value)) {
            groups[dayKey][key].push(value);
          }
        }
      });
    });

    const daily = Object.values(groups)
      .sort((a, b) => a.timestamp - b.timestamp)
      .map((day) => ({
        date: day.date,
        timestamp: day.timestamp,
        count: day.count,
        temperature: average(day.temperature),
        humidity: average(day.humidity),
        ph: average(day.ph),
        tds: average(day.tds),
      }));

    return {
      readings: filteredReadings,
      dailyData: daily,
      startDate: start,
      endDate: now,
    };
  }, [data]);

  const stats = useMemo(
    () =>
      metrics.map((metric) => {
        const values = readings
          .map((reading) => reading[metric.key])
          .filter(
            (value) =>
              value !== null &&
              value !== undefined &&
              value !== "" &&
              Number.isFinite(Number(value))
          )
          .map(Number);

        return {
          ...metric,
          average: average(values),
          minimum: values.length ? Math.min(...values) : null,
          maximum: values.length ? Math.max(...values) : null,
        };
      }),
    [readings]
  );

  const latestReading = readings[readings.length - 1] ?? null;

  function handleExport() {
    const rows = [
      ["AquaCycle Intelligence - Weekly Sensor Report"],
      ["Report Start", formatDate(startDate)],
      ["Report End", formatDate(endDate)],
      ["Total Readings", readings.length],
      ["Days With Readings", dailyData.length],
      ["Latest Reading", formatDateTime(latestReading?.createdAt)],
      [],
      ["Metric", "Average", "Minimum", "Maximum", "Unit"],
      ...stats.map((item) => [
        item.label,
        formatValue(item.average),
        formatValue(item.minimum),
        formatValue(item.maximum),
        item.unit,
      ]),
      [],
      [
        "Date",
        "Readings",
        "Average Temperature (°C)",
        "Average Humidity (%)",
        "Average pH",
        "Average TDS (ppm)",
      ],
      ...dailyData.map((day) => [
        day.date,
        day.count,
        formatValue(day.temperature),
        formatValue(day.humidity),
        formatValue(day.ph),
        formatValue(day.tds),
      ]),
      [],
      [
        "Timestamp",
        "Temperature (°C)",
        "Humidity (%)",
        "pH",
        "TDS (ppm)",
      ],
      ...readings.map((reading) => [
        formatDateTime(reading.createdAt),
        reading.temperature ?? "",
        reading.humidity ?? "",
        reading.ph ?? "",
        reading.tds ?? "",
      ]),
    ];

    downloadCSV(rows, "aquacycle-weekly-report.csv");
  }

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Reports"
        subtitle="Export & Monitor Water Reports"
      />

      {/* Report header and actions */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <FileText size={26} />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                Weekly Sensor Report
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {formatDate(startDate)} – {formatDate(endDate)}
              </p>

              <p className="mt-2 text-sm text-muted-foreground">
                Historical sensor data and calculated statistics. No AI analysis.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm hover:bg-muted disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={isFetching ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              onClick={handleExport}
              disabled={isLoading || isError || readings.length === 0}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>
      </motion.section>

      {/* Loading state */}
      {isLoading && (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <RefreshCw
            size={28}
            className="mx-auto animate-spin text-primary"
          />
          <p className="mt-3 text-sm text-muted-foreground">
            Loading sensor history...
          </p>
        </div>
      )}

      {/* Error state */}
      {!isLoading && isError && (
        <div className="rounded-xl border border-destructive/30 bg-card p-6">
          <h3 className="font-semibold">Unable to load reports</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Check your backend connection and try again.
          </p>
          <button
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            Retry
          </button>
        </div>
      )}

      {/* No data state */}
      {!isLoading && !isError && readings.length === 0 && (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <Database
            size={32}
            className="mx-auto text-muted-foreground"
          />
          <h3 className="mt-3 font-semibold">No weekly data available</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            No readings were found in the last seven days. Check that your
            ESP32 is sending sensor data and your backend is storing it.
          </p>
        </div>
      )}

      {/* Weekly report content */}
      {!isLoading && !isError && readings.length > 0 && (
        <>
          {/* Sensor statistics */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-semibold">Weekly Overview</h2>
              <span className="text-xs text-muted-foreground">
                {readings.length} readings
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item, index) => {
                const Icon = item.Icon;

                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-muted-foreground">
                        Average {item.label}
                      </span>
                      <Icon size={19} className="text-primary" />
                    </div>

                    <p className="mt-3 text-2xl font-semibold tabular-nums">
                      {formatValue(item.average)}
                      {item.unit && (
                        <span className="ml-1 text-sm font-normal text-muted-foreground">
                          {item.unit}
                        </span>
                      )}
                    </p>

                    <div className="mt-4 flex justify-between gap-3 text-xs text-muted-foreground">
                      <span>Min: {formatValue(item.minimum)}</span>
                      <span>Max: {formatValue(item.maximum)}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Report details */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <CalendarDays size={20} className="text-primary" />
                <p className="text-sm text-muted-foreground">
                  Reporting period
                </p>
              </div>
              <p className="mt-3 font-semibold">Last 7 days</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDate(startDate)} – {formatDate(endDate)}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <Database size={20} className="text-primary" />
                <p className="text-sm text-muted-foreground">
                  Recorded readings
                </p>
              </div>
              <p className="mt-3 text-2xl font-semibold">
                {readings.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Available during this period
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-primary" />
                <p className="text-sm text-muted-foreground">
                  Latest reading
                </p>
              </div>
              <p className="mt-3 text-sm font-semibold">
                {formatDateTime(latestReading?.createdAt)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Most recent reading in this period
              </p>
            </div>
          </section>

          {/* Daily averages table */}
          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border p-5">
              <h2 className="font-semibold">Daily Breakdown</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Daily average sensor readings for days with recorded data.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium">Readings</th>
                    <th className="px-5 py-3 font-medium">Temp. (°C)</th>
                    <th className="px-5 py-3 font-medium">Humidity (%)</th>
                    <th className="px-5 py-3 font-medium">pH</th>
                    <th className="px-5 py-3 font-medium">TDS (ppm)</th>
                  </tr>
                </thead>

                <tbody>
                  {dailyData.map((day) => (
                    <tr
                      key={day.timestamp}
                      className="border-t border-border hover:bg-muted/20"
                    >
                      <td className="whitespace-nowrap px-5 py-3 font-medium">
                        {day.date}
                      </td>
                      <td className="px-5 py-3">{day.count}</td>
                      <td className="px-5 py-3">
                        {formatValue(day.temperature)}
                      </td>
                      <td className="px-5 py-3">
                        {formatValue(day.humidity)}
                      </td>
                      <td className="px-5 py-3">
                        {formatValue(day.ph)}
                      </td>
                      <td className="px-5 py-3">
                        {formatValue(day.tds)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Notes */}
          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-semibold">Report Notes</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                • Statistics are calculated from available numeric sensor
                readings.
              </li>
              <li>
                • Daily averages are displayed only for days with recorded data.
              </li>
              <li>
                • The current history API returns at most 50 readings, which
                may not cover the full seven-day period.
              </li>
              <li>
                • pH and TDS alone cannot determine whether water is safe to
                drink or suitable for every reuse application.
              </li>
            </ul>
          </section>
        </>
      )}
    </div>
  );
}