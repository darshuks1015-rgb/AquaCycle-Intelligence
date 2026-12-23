import AnalyticsCards from "@/components/analytics/AnalyticsCards";
import TemperatureChart from "@/components/analytics/TemperatureChart";
import HumidityChart from "@/components/analytics/HumidityChart";
import PHChart from "@/components/analytics/PHChart";
import TDSChart from "@/components/analytics/TDSChart";
import WaterQualityPieChart from "@/components/analytics/WaterQualityPieChart";
import WeeklyStatistics from "@/components/analytics/WeeklyStatistics";

export default function Analytics() {

  return (

    <section className="space-y-10">

      <div>

        <h1 className="text-5xl font-bold">
          Analytics
        </h1>

        <p className="mt-3 text-slate-500">
          Deep insights from your water quality monitoring system.
        </p>

      </div>

      <AnalyticsCards />


      <div className="grid gap-6 lg:grid-cols-2">

        <TemperatureChart />

        <HumidityChart />

        <PHChart />

        <TDSChart />

      </div>


      <div className="grid gap-6 lg:grid-cols-2">

        <WaterQualityPieChart />

        <WeeklyStatistics />

      </div>
    </section>



  );

}