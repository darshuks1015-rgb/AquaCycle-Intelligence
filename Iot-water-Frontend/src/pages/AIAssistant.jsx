import { useCallback, useEffect, useRef, useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import api from "@/api/sensorApi";
import {
  Bot,
  Sparkles,
  Thermometer,
  Droplets,
  FlaskConical,
  Waves,
  Activity,
  AlertTriangle,
  ShieldCheck,
  Send,
  RefreshCw,
  MessageCircle,
  Lightbulb,
  Clock,
} from "lucide-react";

const suggestedQuestions = [
  {
    label: "Analyze water quality",
    question: "Analyze my latest water-quality readings.",
    icon: Activity,
  },
  {
    label: "Why is pH low?",
    question: "My pH reading is low. What should I check?",
    icon: FlaskConical,
  },
  {
    label: "Why is TDS high?",
    question: "Explain possible causes of high TDS in RO reject water.",
    icon: Waves,
  },
  {
    label: "Can I reuse this water?",
    question:
      "What should I check before reusing RO reject water for gardening?",
    icon: Droplets,
  },
];

const sensorConfig = [
  {
    key: "temperature",
    label: "Temperature",
    unit: "°C",
    icon: Thermometer,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    key: "humidity",
    label: "Humidity",
    unit: "%",
    icon: Droplets,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    key: "ph",
    label: "pH Level",
    unit: "",
    icon: FlaskConical,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    key: "tds",
    label: "TDS",
    unit: "ppm",
    icon: Waves,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

const initialMessage = {
  role: "assistant",
  content:
    "Hi! I'm AquaCycle AI. Ask me about your latest sensor readings, pH, TDS, or RO reject water reuse.",
};

function getErrorMessage(error, fallback) {
  const data = error?.response?.data;
  const status = error?.response?.status;

  if (status === 429) {
    return "The AI provider quota/rate limit has been reached. Check your provider's usage limits and try again later.";
  }
  if (status === 503) {
    return "The AI service is temporarily unavailable. Your sensor readings are still available; please try the analysis again later.";
  }
  if (status === 401) {
    return "AI authentication failed. Check the API key in the backend .env file.";
  }

  return data?.message || data?.error || error?.message || fallback;
}

function unwrapSensorResponse(payload) {
  if (!payload || typeof payload !== "object") return null;

  // Supports common API response shapes:
  // { success: true, data: {...} }
  // { success: true, sensor: {...} }
  // { temperature, humidity, ph, tds }
  const candidate = payload.data ?? payload.sensor ?? payload;

  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
    return null;
  }

  const hasSensorValue = [
    "temperature",
    "humidity",
    "ph",
    "tds",
  ].some((key) => candidate[key] !== undefined && candidate[key] !== null);

  return hasSensorValue ? candidate : null;
}

function formatValue(value, unit = "") {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";
  return `${number}${unit ? ` ${unit}` : ""}`;
}

function getStatusStyle(status) {
  const value = String(status || "").toLowerCase();

  if (
    value.includes("critical") ||
    value.includes("poor") ||
    value.includes("unsafe")
  ) {
    return "border-red-200 bg-red-50 text-red-700";
  }

  if (value.includes("warning") || value.includes("moderate")) {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  if (
    value.includes("good") ||
    value.includes("excellent") ||
    value.includes("normal")
  ) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  return "border-slate-200 bg-slate-100 text-slate-600";
}

function normalizeAnalysis(value) {
  if (!value || typeof value !== "object") return null;

  // Accept either a direct analysis object or a wrapped { analysis: {...} }.
  const analysis = value.analysis ?? value;
  if (!analysis || typeof analysis !== "object") return null;

  const hasExpectedFields = [
    "status",
    "score",
    "summary",
    "trend",
    "issues",
    "recommendation",
  ].some((key) => analysis[key] !== undefined);

  if (!hasExpectedFields) return null;

  return {
    status: analysis.status ?? "Unavailable",
    score:
      analysis.score !== null &&
      analysis.score !== undefined &&
      Number.isFinite(Number(analysis.score))
        ? Number(analysis.score)
        : null,
    summary: analysis.summary ?? "No summary was returned.",
    trend: analysis.trend ?? "No trend information was returned.",
    issues: Array.isArray(analysis.issues)
      ? analysis.issues.map((item) => String(item))
      : [],
    recommendation:
      analysis.recommendation ?? "No recommendation was returned.",
  };
}

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [sensorData, setSensorData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [messages, setMessages] = useState([initialMessage]);

  const [isLoadingSensor, setIsLoadingSensor] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isChatting, setIsChatting] = useState(false);

  const [sensorError, setSensorError] = useState("");
  const [analysisError, setAnalysisError] = useState("");
  const [chatError, setChatError] = useState("");

  const analysisInFlight = useRef(false);
  const chatInFlight = useRef(false);

  const fetchLatestSensor = useCallback(async () => {
    try {
      const response = await api.get("/sensor/latest");
      const payload = response.data;

      if (payload?.success === false) {
        throw new Error(payload.message || "Sensor request failed.");
      }

      const latest = unwrapSensorResponse(payload);
      if (latest) {
        setSensorData(latest);
        setSensorError("");
      } else {
        setSensorError("The sensor endpoint returned no readable sensor values.");
      }
    } catch (error) {
      console.error("Latest sensor request failed:", error);
      setSensorError(
        getErrorMessage(error, "Unable to load the latest sensor readings.")
      );
    } finally {
      setIsLoadingSensor(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let intervalId;

    const load = async () => {
      if (mounted) await fetchLatestSensor();
    };

    load();
    intervalId = setInterval(load, 5000);

    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
  }, [fetchLatestSensor]);

  const handleAnalyze = async () => {
    if (analysisInFlight.current) return;

    analysisInFlight.current = true;
    setIsAnalyzing(true);
    setAnalysisError("");

    try {
      const response = await api.get("/ai/analyze");
      const result = response.data;

      if (result?.success === false) {
        throw new Error(result.message || "The analysis request failed.");
      }

      const normalized = normalizeAnalysis(result?.analysis ?? result);

      if (!normalized) {
        console.error("Unexpected AI analysis response:", result);
        throw new Error(
          "The server responded, but its analysis data was missing or had an unexpected format."
        );
      }

      setAnalysis(normalized);

      const latest = unwrapSensorResponse(result?.sensor);
      if (latest) setSensorData(latest);

      const analysisMessage = [
        `Water quality status: ${normalized.status}`,
        `AI score: ${normalized.score === null ? "Unavailable" : `${normalized.score}/100`}`,
        `Summary: ${normalized.summary}`,
        `Trend: ${normalized.trend}`,
        `Issues: ${normalized.issues.length ? normalized.issues.join("; ") : "No specific issues returned."}`,
        `Recommendation: ${normalized.recommendation}`,
      ].join("\n\n");

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: analysisMessage },
      ]);
    } catch (error) {
      console.error("Water-quality analysis failed:", error);
      setAnalysisError(
        getErrorMessage(error, "Unable to analyze water quality.")
      );
    } finally {
      analysisInFlight.current = false;
      setIsAnalyzing(false);
    }
  };

  const handleQuestion = async (value = question) => {
    const trimmed = value.trim();
    if (!trimmed || chatInFlight.current) return;

    chatInFlight.current = true;
    setQuestion("");
    setChatError("");
    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmed },
    ]);
    setIsChatting(true);

    try {
      const response = await api.post("/ai/chat", { message: trimmed });
      const payload = response.data;

      if (payload?.success === false) {
        throw new Error(payload.message || "The AI chat request failed.");
      }

      const answer = payload?.answer ?? payload?.reply;
      if (typeof answer !== "string" || !answer.trim()) {
        console.error("Unexpected AI chat response:", payload);
        throw new Error("The server did not return an AI answer.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: answer.trim() },
      ]);
    } catch (error) {
      console.error("AI chat failed:", error);
      setChatError(
        getErrorMessage(error, "Unable to get an AI response. Please try again.")
      );
    } finally {
      chatInFlight.current = false;
      setIsChatting(false);
    }
  };

  const status = analysis?.status || "Awaiting analysis";

  return (
    <section className="space-y-8 pb-10">
      <PageHeader
        title="AI Assistant"
        subtitle="AI-powered water intelligence for AquaCycle"
      />

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-600 to-blue-600 p-6 text-white shadow-xl sm:p-9">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-16 right-1/3 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm">
              <Sparkles size={16} />
              AI Water Intelligence
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Understand your water. Make smarter decisions.
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-indigo-100">
              Explore sensor readings, understand possible water-quality issues,
              and get recommendations for RO reject water reuse.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="rounded-2xl bg-white/15 p-3">
              <Bot size={34} />
            </div>
            <div>
              <p className="font-semibold">AquaCycle AI</p>
              <p className="mt-1 text-sm text-indigo-100">
                {analysis ? "Analysis available" : "Ready to analyze"}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-indigo-100">
                <span
                  className={`h-2 w-2 rounded-full ${
                    sensorError ? "bg-amber-300" : "bg-emerald-300"
                  }`}
                />
                {sensorError ? "Sensor API needs attention" : "Sensor API connected"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis and sensor snapshot */}
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-violet-600">
                <Sparkles size={20} />
                <span className="text-sm font-semibold">Latest AI assessment</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                Water Quality Analysis
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Assess the latest sensor readings and review potential risks.
              </p>
            </div>
            <div className="rounded-2xl bg-violet-50 p-3 text-violet-600">
              <ShieldCheck size={28} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4">
            <div>
              <p className="text-sm text-slate-500">Overall status</p>
              <span
                className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-sm font-semibold ${getStatusStyle(status)}`}
              >
                {status}
              </span>
            </div>
            <div>
              <p className="text-sm text-slate-500">AI score</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                {analysis?.score === null || analysis?.score === undefined
                  ? "—"
                  : `${analysis.score}/100`}
              </p>
            </div>
          </div>

          {analysis ? (
            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-700">
              <div>
                <h4 className="font-semibold text-slate-900">Summary</h4>
                <p className="mt-1">{analysis.summary}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Trend</h4>
                <p className="mt-1">{analysis.trend}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">AI Findings</h4>
                {analysis.issues.length ? (
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {analysis.issues.map((issue, index) => (
                      <li key={`${index}-${issue}`}>{issue}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1">No specific issues were returned.</p>
                )}
              </div>
              <div className="rounded-xl bg-violet-50 p-4">
                <h4 className="font-semibold text-violet-800">
                  AI Recommendation
                </h4>
                <p className="mt-1">{analysis.recommendation}</p>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
              Click <strong>Analyze Water Quality</strong> to generate an
              assessment from the latest saved sensor readings. Results will
              appear here after the AI provider responds successfully.
            </div>
          )}

          {analysisError && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {analysisError}
            </p>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <RefreshCw
              size={18}
              className={isAnalyzing ? "animate-spin" : ""}
            />
            {isAnalyzing ? "Analyzing..." : "Analyze Water Quality"}
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Activity size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Sensor Snapshot</h3>
              <p className="text-sm text-slate-500">Latest available measurements</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {sensorConfig.map((sensor) => {
              const Icon = sensor.icon;
              const value = sensorData?.[sensor.key];

              return (
                <div
                  key={sensor.key}
                  className="rounded-2xl border border-slate-100 p-4 transition hover:border-slate-200 hover:shadow-sm"
                >
                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${sensor.bg} ${sensor.color}`}
                  >
                    <Icon size={21} />
                  </div>
                  <p className="text-xs text-slate-500">{sensor.label}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {formatValue(value, sensor.unit)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <p>
              {sensorError ||
                (isLoadingSensor
                  ? "Loading latest sensor readings..."
                  : sensorData
                    ? "Sensor readings are connected and refresh every 5 seconds."
                    : "No sensor readings are available yet.")}
            </p>
          </div>
        </div>
      </div>

      {/* Suggested questions */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-50 p-3 text-cyan-700">
            <Lightbulb size={23} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Explore with AI</h3>
            <p className="text-sm text-slate-500">
              Select a suggested question to get started.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {suggestedQuestions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                disabled={isChatting}
                onClick={() => handleQuestion(item.question)}
                className="group rounded-2xl border border-slate-200 p-4 text-left transition hover:-translate-y-1 hover:border-violet-300 hover:bg-violet-50/50 hover:shadow-md disabled:opacity-50"
              >
                <Icon
                  size={22}
                  className="mb-4 text-violet-600 transition group-hover:scale-110"
                />
                <p className="font-semibold text-slate-800">{item.label}</p>
                <p className="mt-1 text-xs text-slate-500">Ask AquaCycle AI</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
            <MessageCircle size={23} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Ask AquaCycle AI</h3>
            <p className="text-sm text-slate-500">
              Water-quality questions and reuse guidance
            </p>
          </div>
        </div>

        <div className="max-h-[420px] space-y-4 overflow-y-auto bg-slate-50/70 p-5 sm:p-7">
          {messages.map((message, index) => (
            <div
              key={`${index}-${message.role}`}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[75%] ${
                  message.role === "user"
                    ? "rounded-br-md bg-violet-600 text-white"
                    : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}

          {isChatting && (
            <p className="text-sm text-slate-500">
              AquaCycle AI is preparing an answer...
            </p>
          )}

          {chatError && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {chatError}
            </p>
          )}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleQuestion();
          }}
          className="flex items-center gap-3 border-t border-slate-100 p-4 sm:p-5"
        >
          <div className="hidden rounded-xl bg-slate-100 p-3 text-slate-500 sm:block">
            <Bot size={22} />
          </div>
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about pH, TDS, water reuse..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            aria-label="Ask AquaCycle AI a question"
          />
          <button
            type="submit"
            disabled={!question.trim() || isChatting}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={17} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>

        <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-400 sm:px-7">
          <Clock size={14} />
          AI responses use your backend; verify sensor calibration before making
          reuse decisions.
        </div>
      </div>
    </section>
  );
}
