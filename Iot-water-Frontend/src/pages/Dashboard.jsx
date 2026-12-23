import PageHeader from "@/components/common/PageHeader";
import HeroSection from "@/components/dashboard/HeroSection";
import IoTPipeline from "@/components/dashboard/IoTPipeline";
import ChartsSection from "@/components/dashboard/ChartsSection";
import AIInsights from "@/components/dashboard/AIInsights";
import MetricsSection from "@/components/dashboard/MetricsSection";

import {
  Thermometer,
  Droplets,
  FlaskConical,
  Waves,
} from "lucide-react";

export default function Dashboard() {
  return (
    <>

      <HeroSection />

      <MetricsSection />

      <ChartsSection />

      {import.meta.env.MODE !== "demo" && <AIInsights />}

      {/* IoT Pipeline */}
      {import.meta.env.MODE !== "demo" && <IoTPipeline />}
    </>
  );
}