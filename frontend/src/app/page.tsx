"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import LoadingScreen from "@/components/common/LoadingScreen";

import Hero from "@/sections/Hero";

import GithubStats from "@/components/dashboard/GithubStats";

import SystemStats from "@/components/dashboard/SystemStats";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <DashboardLayout>

      <Hero />

      <div className="mt-12">
        <SystemStats />
      </div>

      <div className="mt-12">
        <GithubStats />
      </div>

    </DashboardLayout>
  );
}