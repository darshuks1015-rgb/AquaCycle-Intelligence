import {
  Thermometer,
  Cpu,
  Server,
  Database,
  MonitorSmartphone,
  Bot,
  ArrowRight,
} from "lucide-react";

const pipeline = [
  {
    title: "Sensors",
    icon: Thermometer,
    color: "bg-blue-500",
  },
  {
    title: "ESP32",
    icon: Cpu,
    color: "bg-cyan-500",
  },
  {
    title: "Backend",
    icon: Server,
    color: "bg-violet-500",
  },
  {
    title: "MongoDB",
    icon: Database,
    color: "bg-green-500",
  },
  {
    title: "Dashboard",
    icon: MonitorSmartphone,
    color: "bg-orange-500",
  },
  {
    title: "Gemini AI",
    icon: Bot,
    color: "bg-pink-500",
  },
];

export default function IoTPipeline() {
  return (
    <section className="mt-10 rounded-3xl bg-white p-8 shadow-lg">

      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Live IoT Data Pipeline
        </h2>

        <p className="text-slate-500 mt-2">
          Real-time data flow from sensors to AI.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">

        {pipeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center"
            >
              <div className="flex flex-col items-center">

                <div
                  className={`h-20 w-20 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg`}
                >
                  <Icon size={34} />
                </div>

                <p className="mt-3 font-semibold">
                  {item.title}
                </p>

              </div>

              {index !== pipeline.length - 1 && (
                <ArrowRight
                  className="mx-5 text-slate-400"
                  size={28}
                />
              )}
            </div>
          );
        })}

      </div>

    </section>
  );
}