
import { useQueryClient } from "@tanstack/react-query";
import useAIAnalysis from "@/hooks/useAIAnalysis";
import {
  Bot,
  AlertTriangle,
  Sparkles,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

export default function AIInsights() {
  const queryClient = useQueryClient();
  const { data, isLoading, isFetching, error } = useAIAnalysis();

  const analysis = data?.analysis;

  const handleRetry = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["ai-analysis"],
      exact: true,
    });
  };

  const status = analysis?.status || "Awaiting analysis";

  const statusColor =
    status === "Good"
      ? "bg-green-50 border-green-200 text-green-700"
      : status === "Warning"
        ? "bg-yellow-50 border-yellow-200 text-yellow-700"
        : status === "Critical"
          ? "bg-red-50 border-red-200 text-red-700"
          : "bg-slate-50 border-slate-200 text-slate-700";

  return (
    <section className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg sm:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className="rounded-2xl bg-violet-500 p-4 text-white">
          <Bot size={32} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            AI Water Analysis
          </h2>
          <p className="text-slate-500">
            Powered by Google Gemini AI
          </p>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center gap-3 rounded-2xl bg-violet-50 p-5 text-violet-700">
          <Loader2 className="animate-spin" size={24} />
          <p className="font-medium">Loading water-quality analysis...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-1 shrink-0" size={22} />
            <div className="min-w-0 flex-1">
              <h3 className="font-bold">
                Unable to load AI analysis
              </h3>
              <p className="mt-2 break-words text-sm">
                {error.response?.data?.message ||
                  error.message ||
                  "The AI service is temporarily unavailable."}
              </p>

              <button
                type="button"
                onClick={handleRetry}
                disabled={isFetching}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={isFetching ? "animate-spin" : ""}
                />
                Try again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Analysis */}
      {analysis && (
        <>
          <div className={`rounded-2xl border p-5 ${statusColor}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium opacity-80">
                  Overall Water Quality
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">
                  {analysis.status}
                </h3>
              </div>

              <div className="text-right">
                <p className="text-sm font-medium">AI Score</p>
                <p className="text-4xl font-extrabold">
                  {Number.isFinite(Number(analysis.score))
                    ? Number(analysis.score)
                    : "—"}
                  <span className="ml-1 text-base font-medium">/100</span>
                </p>
              </div>
            </div>
          </div>

          {analysis.summary && (
            <div className="mt-6">
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                Summary
              </h3>
              <p className="leading-7 text-slate-700">
                {analysis.summary}
              </p>
            </div>
          )}

          {analysis.trend && (
            <div className="mt-6">
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                Trend
              </h3>
              <p className="leading-7 text-slate-700">
                {analysis.trend}
              </p>
            </div>
          )}

          <div className="mt-6">
            <h3 className="mb-4 text-xl font-bold text-slate-900">
              AI Findings
            </h3>

            {Array.isArray(analysis.issues) &&
            analysis.issues.length > 0 ? (
              <div className="space-y-3">
                {analysis.issues.map((issue, index) => (
                  <div
                    key={`${index}-${issue}`}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                  >
                    <AlertTriangle
                      className="mt-1 shrink-0 text-amber-500"
                      size={21}
                    />
                    <p className="leading-7 text-slate-700">{issue}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500">
                No specific findings were returned.
              </p>
            )}
          </div>

          {analysis.recommendation && (
            <div className="mt-7 rounded-2xl bg-violet-50 p-6">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="text-violet-600" size={22} />
                <h4 className="text-lg font-bold text-violet-900">
                  AI Recommendation
                </h4>
              </div>

              <p className="leading-8 text-slate-700">
                {analysis.recommendation}
              </p>
            </div>
          )}

          <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500">
            <ShieldCheck size={16} className="mt-0.5 shrink-0" />
            AI output is advisory. Verify sensor calibration and water chemistry
            before deciding whether to reuse the water.
          </div>
        </>
      )}

      {/* Refresh button when an analysis is already displayed */}
      {analysis && !error && (
        <button
          type="button"
          onClick={handleRetry}
          disabled={isFetching}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={18}
            className={isFetching ? "animate-spin" : ""}
          />
          {isFetching ? "Refreshing..." : "Refresh AI Analysis"}
        </button>
      )}
    </section>
  );
}
