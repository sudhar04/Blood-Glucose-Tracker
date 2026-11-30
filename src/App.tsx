import {
  Activity,
  LayoutDashboard,
  ClipboardList,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Plus,
  Menu,
  Heart,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  Clock,
  MoreHorizontal,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useState } from "react";

import AddReadingModal, {
  type NewReading,
  type ReadingSlot,
} from "./components/AddReadingModal";

interface Reading {
  id: number;
  value: number;
  slot: ReadingSlot;
  time: string;
  date: string;
}

const chartData = [
  { time: "6 AM", value: 95 },
  { time: "8 AM", value: 128 },
  { time: "10 AM", value: 145 },
  { time: "12 PM", value: 115 },
  { time: "2 PM", value: 162 },
  { time: "4 PM", value: 138 },
  { time: "6 PM", value: 120 },
  { time: "8 PM", value: 105 },
];

function getLocalDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const demoReadings: Reading[] = [];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Readings", icon: ClipboardList, active: false },
  { name: "Reports", icon: ChartNoAxesCombined, active: false },
  { name: "Settings", icon: Settings, active: false },
];

function App() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const [readings, setReadings] = useState<Reading[]>(demoReadings);
  const [showAddReading, setShowAddReading] = useState(false);

    function handleAddReading(reading: NewReading) {
      const existingForDate = readings.filter(
        (item) => item.date === reading.date,
      );

      const duplicateSlot = existingForDate.some(
        (item) => item.slot === reading.slot,
      );

      if (duplicateSlot) {
        alert("A reading already exists for this time slot on this date.");
        return;
      }

      if (existingForDate.length >= 4) {
        alert("Maximum 4 readings are allowed per day.");
        return;
      }

    const newReading: Reading = {
        id: Date.now(),
        value: reading.value,
        date: reading.date,
        slot: reading.slot,
        time: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      };

      setReadings((previous) => [...previous, newReading]);
      setShowAddReading(false);
    }

    const todaysReadings = readings.filter(
  (reading) => reading.date === getLocalDate(),
);

const averageGlucose =
  todaysReadings.length > 0
    ? (
        todaysReadings.reduce((total, reading) => total + reading.value, 0) /
        todaysReadings.length
      ).toFixed(1)
    : "—";

const latestReading =
  todaysReadings.length > 0
    ? todaysReadings[todaysReadings.length - 1]
    : null;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-7 lg:flex">

          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white">
              <Heart size={23} fill="currentColor" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                Sweety
              </h1>
              <p className="text-xs text-slate-400">
                Glucose tracker
              </p>
            </div>
          </div>

          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    item.active
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl bg-emerald-50 p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Heart size={20} />
            </div>

            <h3 className="text-sm font-semibold text-slate-800">
              Your health matters
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Keep tracking your readings and building healthy habits every day.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">

            <div className="flex items-center gap-3">
              <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden">
                <Menu size={22} />
              </button>

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Dashboard
                </h2>
                <p className="hidden text-sm text-slate-400 sm:block">
                  Monitor your glucose levels
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100">
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                  S
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-slate-800">
                    Sweety User
                  </p>
                  <p className="text-xs text-slate-400">
                    Personal account
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard body */}
          <div className="space-y-7 p-5 sm:p-8">

            {/* Welcome */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Good morning! 👋
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Here's an overview of your glucose activity.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays size={18} />
                {currentDate}
              </div>
            </section>

            {/* Summary cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {/* Average */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Average glucose
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Activity size={20} />
                  </div>
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {averageGlucose}
                  </h3>

                  <span className="mb-1 text-sm text-slate-400">
                    mg/dL
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600">
                  <TrendingDown size={15} />
                  Demo dashboard data
                </div>
              </div>

              {/* Today's readings */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Today's readings
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ClipboardList size={20} />
                  </div>
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {todaysReadings.length}
                  </h3>

                  <span className="mb-1 text-sm text-slate-400">
                    / 4 slots
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-blue-600">
                  <CalendarDays size={15} />
                  Daily tracking
                </div>
              </div>

              {/* Latest reading */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Latest reading
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Clock size={20} />
                  </div>
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {latestReading ? latestReading.value : "—"}
                  </h3>

                  <span className="mb-1 text-sm text-slate-400">
                    mg/dL
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-violet-600">
                  <Clock size={15} />
                  {latestReading
                    ? `${latestReading.slot} · ${latestReading.time}`
                    : "No readings yet"}
                </div>
              </div>
            </section>

            {/* Chart */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Glucose overview
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Today's glucose trend
                  </p>
                </div>

                <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                  Today
                </button>
              </div>

              <div className="h-64 w-full sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="glucoseGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#10b981"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="100%"
                          stopColor="#10b981"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#E2E8F0"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="time"
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      domain={[40, 250]}
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#10b981"
                      strokeWidth={3}
                      fill="url(#glucoseGradient)"
                      dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Readings */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 p-5 sm:p-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Today's readings
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Your daily glucose log
                  </p>
                </div>

                <button
                  onClick={() => setShowAddReading(true)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
                >
                  <Plus size={17} />
                  <span className="hidden sm:inline">Add reading</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="border-y border-slate-100 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Time slot
                      </th>

                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Glucose
                      </th>

                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Time
                      </th>

                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {todaysReadings.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center">
                          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Activity size={22} />
                          </div>

                          <p className="font-medium text-slate-700">
                            No readings yet
                          </p>

                          <p className="mt-1 text-sm text-slate-400">
                            Add your first glucose reading to get started.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      todaysReadings.map((reading) => (
                        <tr
                          key={reading.id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-4 text-sm font-medium text-slate-700">
                            {reading.slot}
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                              {reading.value} mg/dL
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-500">
                            {reading.time}
                          </td>

                          <td className="px-6 py-4">
                            <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                              <MoreHorizontal size={20} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-100 p-4 text-center">
                <button className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700">
                  View all readings
                </button>
              </div>
            </section>

            {/* Footer */}
            <footer className="pb-3 text-center text-xs text-slate-400">
              Sweety Glucose Tracker · Track your health, one day at a time.
            </footer>

          </div>
        </main>
      </div>

      {showAddReading && (
        <AddReadingModal
          onClose={() => setShowAddReading(false)}
          onSubmit={handleAddReading}
        />
      )}

    </div>
  );
}

export default App;

