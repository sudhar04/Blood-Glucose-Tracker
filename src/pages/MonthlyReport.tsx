import { useEffect, useState } from "react";
import {
  Activity,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  BarChart3,
  RefreshCw,
  Download,
  LayoutDashboard,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getMonthToDateReport } from "../services/reportService";

interface ReportReading {
  id: number;
  glucose_value: number;
  reading_slot: string;
  reading_date: string;
  notes?: string | null;
  created_at?: string;
}

interface MonthlyReportData {
  startDate: string;
  endDate: string;
  totalReadings: number;
  averageGlucose: number | null;
  highestGlucose: number | null;
  lowestGlucose: number | null;
  readings: ReportReading[];
}

const slotLabels: Record<string, string> = {
  morning: "Morning",
  after_breakfast: "After Breakfast",
  after_lunch: "After Lunch",
  after_dinner: "After Dinner",
};

function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatChartDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function MonthlyReport() {
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = useState(0);

  const [date, setDate] = useState(getTodayDate());
  const [report, setReport] = useState<MonthlyReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReport() {
      try {
        setLoading(true);
        setError("");

        const response = await getMonthToDateReport(date);

        setReport(response.data);
      } catch (err: any) {
        console.error("Monthly report error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load monthly report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [date, refreshKey]);


    const chartData = (report?.readings ?? [])
    .slice()
    .sort((a, b) => {
      const dateCompare = a.reading_date.localeCompare(b.reading_date);

      if (dateCompare !== 0) return dateCompare;

      const slotOrder: Record<string, number> = {
        morning: 1,
        after_breakfast: 2,
        after_lunch: 3,
        after_dinner: 4,
      };

      return (
        (slotOrder[a.reading_slot] ?? 0) -
        (slotOrder[b.reading_slot] ?? 0)
      );
    })
    .map((reading) => ({
      date: reading.reading_date,
      dateLabel: formatChartDate(reading.reading_date),
      slot: slotLabels[reading.reading_slot] ?? reading.reading_slot,
      glucose: reading.glucose_value,
    }));



  function formatDate(value: string) {
    if (!value) return "";

    const [year, month, day] = value.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );
  }

  function formatMonth(value: string) {
    if (!value) return "";

    const [year, month] = value.split("-").map(Number);

    return new Date(year, month - 1, 1).toLocaleDateString(
      "en-US",
      {
        month: "long",
        year: "numeric",
      }
    );
  }


  const handleExportCSV = () => {
    if (!report || report.readings.length === 0) {
        alert("No readings available to export.");
        return;
    }

    const headers = ["Date", "Time Slot", "Glucose Value (mg/dL)", "Notes"];

    const rows = report.readings.map((reading) => [
        reading.reading_date,
        reading.reading_slot,
        reading.glucose_value,
        reading.notes ?? "",
    ]);

    const csvContent = [
        headers.join(","),
        ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
        ),
    ].join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sweety-monthly-glucose-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };



  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <BarChart3 size={24} />
            </div>

            <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                Month-to-date Report
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                Review your glucose activity throughout the month.
            </p>
            </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <button
            onClick={() => navigate("/")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:flex-none sm:px-4"
            >
            <LayoutDashboard size={16} />
            Dashboard
            </button>

            <button
            onClick={() => setRefreshKey((prev) => prev + 1)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:flex-none sm:px-4"
            >
            <RefreshCw size={16} />
            Refresh
            </button>
        </div>
        </div>

        {/* Date Selector */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <label
            htmlFor="monthly-report-date"
            className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700"
          >
            <CalendarDays size={18} className="text-emerald-600" />
            Select Report Date
          </label>

          <input
            id="monthly-report-date"
            type="date"
            value={date}
            max={getTodayDate()}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:max-w-xs"
          />

          <p className="mt-2 text-sm text-slate-400">
            {formatMonth(date)}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw
                size={30}
                className="animate-spin text-emerald-600"
              />

              <p className="text-sm text-slate-500">
                Loading monthly report...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-600">{error}</p>

            <button
              onClick={() => setDate(date)}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Report */}
        {!loading && !error && report && (
          <>
            {/* Date Range */}
            <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 sm:p-5">
              <p className="text-sm font-medium text-emerald-700">
                Reporting period
              </p>

              <p className="mt-2 font-semibold text-slate-800">
                {formatDate(report.startDate)} – {formatDate(report.endDate)}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Month-to-date statistics
              </p>
            </div>

            {/* Summary Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {/* Average */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Average Glucose
                  </p>

                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Activity size={20} />
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="text-3xl font-bold text-slate-800">
                    {report.averageGlucose ?? "--"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    mg/dL
                  </p>
                </div>
              </div>

              {/* Highest */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Highest Reading
                  </p>

                  <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                    <TrendingUp size={20} />
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="text-3xl font-bold text-slate-800">
                    {report.highestGlucose ?? "--"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    mg/dL
                  </p>
                </div>
              </div>

              {/* Lowest */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Lowest Reading
                  </p>

                  <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                    <TrendingDown size={20} />
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="text-3xl font-bold text-slate-800">
                    {report.lowestGlucose ?? "--"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    mg/dL
                  </p>
                </div>
              </div>

              {/* Total */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Total Readings
                  </p>

                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                    <BarChart3 size={20} />
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="text-3xl font-bold text-slate-800">
                    {report.totalReadings}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    readings recorded
                  </p>
                </div>
              </div>
            </div>
            

                        {/* Monthly Glucose Trend */}
            <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Glucose Trend
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Glucose readings throughout this month.
                </p>
              </div>

              {chartData.length === 0 ? (
                <div className="flex h-72 items-center justify-center text-center">
                  <div>
                    <Activity
                      size={32}
                      className="mx-auto mb-3 text-emerald-500"
                    />

                    <p className="font-medium text-slate-700">
                      No chart data available
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Add readings to view your glucose trend.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={chartData}
                      margin={{
                        top: 10,
                        right: 20,
                        left: 0,
                        bottom: 10,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e2e8f0"
                      />

                      <XAxis
                        dataKey="dateLabel"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                      />

                      <YAxis
                        domain={["auto", "auto"]}
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        width={50}
                      />

                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload || payload.length === 0) {
                            return null;
                          }

                          const item = payload[0].payload;

                          return (
                            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                              <p className="text-sm font-medium text-slate-800">
                                {formatDate(item.date)}
                              </p>

                              <p className="mt-1 text-sm text-slate-500">
                                {item.slot}
                              </p>

                              <p className="mt-2 font-semibold text-emerald-600">
                                {item.glucose} mg/dL
                              </p>
                            </div>
                          );
                        }}
                      />

                      <Line
                        type="monotone"
                        dataKey="glucose"
                        stroke="#10b981"
                        strokeWidth={3}
                        dot={{
                          r: 5,
                          fill: "#10b981",
                          strokeWidth: 2,
                          stroke: "#ffffff",
                        }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>



            {/* Reading History */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-100 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Monthly Reading History
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  All readings recorded during this reporting period.
                </p>
              </div>
              <button
                onClick={handleExportCSV}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 sm:w-auto"
               >
                    <Download size={18} />
                    Export CSV
                </button>
                </div>
            </div>

              {report.readings.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <Activity size={24} />
                  </div>

                  <h3 className="font-medium text-slate-700">
                    No readings found
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    No glucose readings were recorded during this period.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Date
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Time Slot
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Glucose Value
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Notes
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {report.readings.map((reading) => (
                        <tr
                          key={reading.id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-4 text-sm text-slate-500">
                            {formatDate(reading.reading_date)}
                          </td>

                          <td className="px-6 py-4 text-sm font-medium text-slate-700">
                            {slotLabels[reading.reading_slot] ||
                              reading.reading_slot}
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                              {reading.glucose_value} mg/dL
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-500">
                            {reading.notes || "--"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MonthlyReport;