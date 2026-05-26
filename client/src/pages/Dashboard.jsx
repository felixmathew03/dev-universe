import {
    Flame,
    Trophy,
    CheckCircle,
    Activity,
  } from "lucide-react";
  import { useState,useEffect } from "react";
  import api from "../services/api";
  import { logError } from "../utils/logError";
  import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    Tooltip,
    CartesianGrid,
    BarChart,
    Bar,
  } from "recharts";
  import posthog from '../posthog';
  import * as Sentry from '@sentry/react'
  
  const productivityData = [
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 5 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 6 },
    { day: "Fri", hours: 3 },
    { day: "Sat", hours: 7 },
    { day: "Sun", hours: 5 },
  ];
  
  const habitData = [
    { habit: "Coding", completed: 7 },
    { habit: "DSA", completed: 5 },
    { habit: "Reading", completed: 4 },
    { habit: "Projects", completed: 6 },
  ];
  
  const statCards = [
    {
      title: "XP Points",
      value: "12,450",
      icon: Trophy,
    },
    {
      title: "Current Streak",
      value: "21 Days",
      icon: Flame,
    },
    {
      title: "Habits Completed",
      value: "128",
      icon: CheckCircle,
    },
    {
      title: "Productivity Score",
      value: "89%",
      icon: Activity,
    },
  ];
  
  export default function Dashboard() {
    const [stats, setStats] = useState(null);

  const token = localStorage.getItem("token");


  const fetchDashboard = async () => {
    try {

      const res = await api.get(
        "/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "Dashboard/fetch",
      });
    }
  };


  useEffect(() => {
    fetchDashboard();
  }, []);


  if (!stats) {
    return (
      <div className="text-white">
        Loading Dashboard...
      </div>
    );
  }


  const statCards = [
    {
      title: "Total Habits",
      value: stats.totalHabits,
      icon: Trophy,
    },
    {
      title: "Longest Streak",
      value: `${stats.longestStreak} 🔥`,
      icon: Flame,
    },
    {
      title: "Total Completions",
      value: stats.totalCompleted,
      icon: CheckCircle,
    },
    {
      title: "Consistency",
      value: `${Math.min(
        stats.totalCompleted * 5,
        100
      )}%`,
      icon: Activity,
    },
  ];


  return (
    <div className="space-y-8">

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {statCards.map((card) => {

          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-[#111827] border border-gray-800 rounded-3xl p-6"
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-gray-400 text-sm">
                    {card.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {card.value}
                  </h2>

                </div>

                <div className="bg-indigo-600/20 p-4 rounded-2xl">
                  <Icon
                    className="text-indigo-400"
                    size={28}
                  />
                </div>

              </div>

            </div>
          );
        })}
      </div>


      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {/* WEEKLY PRODUCTIVITY */}
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

          <h2 className="text-xl font-semibold mb-6">
            Weekly Productivity
          </h2>

          <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={stats.weeklyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1f2937"
                />

                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#6366f1"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>
        </div>


        {/* HABIT STREAKS */}
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

          <h2 className="text-xl font-semibold mb-6">
            Habit Streaks
          </h2>

          <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={stats.habitChart}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1f2937"
                />

                <XAxis
                  dataKey="habit"
                  stroke="#9ca3af"
                />

                <Tooltip />

                <Bar
                  dataKey="streak"
                  fill="#8b5cf6"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>
        </div>
      </div>


      {/* RECENT SUMMARY */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

        <h2 className="text-xl font-semibold mb-6">
          Progress Summary
        </h2>

        <div className="space-y-4">

          <div className="bg-[#1f2937] p-4 rounded-2xl flex justify-between">
            <span>Total Habits Created</span>
            <span className="text-indigo-400">
              {stats.totalHabits}
            </span>
          </div>

          <div className="bg-[#1f2937] p-4 rounded-2xl flex justify-between">
            <span>Total Habit Completions</span>
            <span className="text-green-400">
              {stats.totalCompleted}
            </span>
          </div>

          <div className="bg-[#1f2937] p-4 rounded-2xl flex justify-between">
            <span>Best Streak</span>
            <span className="text-orange-400">
              🔥 {stats.longestStreak}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
  }