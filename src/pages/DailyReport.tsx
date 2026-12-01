import { useEffect, useState } from "react";
import {
  Activity,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  BarChart3,
  RefreshCw,
  LayoutDashboard,
} from "lucide-react";

import { getDailyReport } from "../services/reportService";
import { useNavigate } from "react-router-dom";
interface ReportReading {
  id: number;
  glucose_value: number;
  reading_slot: string;
  reading_date: string;
  notes?: string | null;
  created_at?: string;
}

interface DailyReportData {
  date: string;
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

function DailyReport() {
  const navigate = useNavigate();
  const [date, setDate] = useState(getTodayDate());
  const [report, setReport] = useState<DailyReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReport() {
      try {
        setLoading(true);
        setError("");

        const response = await getDailyReport(date);

        setReport(response.data);
      } catch (err: any) {
        console.error("Daily report error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load daily report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [date]);

  const formatDate = (value: string) => {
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
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <BarChart3 size={24} />
            </div>

            <div>
                <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                Daily Report
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                Review your glucose readings and daily statistics.
                </p>
            </div>
            </div>

            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <button
                onClick={() => navigate("/")}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:flex-none sm:px-4"
            >
                <LayoutDashboard size={16} />
                Dashboard
            </button>

            <button
                onClick={() => window.location.reload()}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:flex-none sm:px-4"
            >
                <RefreshCw size={18} />
                Refresh
            </button>
            </div>
        </div>
        </div>

        {/* Date Selector */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <label
            htmlFor="report-date"
            className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700"
          >
            <CalendarDays size={18} className="text-emerald-600" />
            Select Report Date
          </label>

          <input
            id="report-date"
            type="date"
            value={date}
            max={getTodayDate()}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:max-w-xs"
          />

          <p className="mt-2 text-sm text-slate-400">
            {formatDate(date)}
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
                Loading report...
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

            {/* Readings */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-100 p-4 sm:p-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Readings for {formatDate(report.date)}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Individual glucose measurements for the selected date.
                </p>
              </div>

              {report.readings.length === 0 ? (
                <div className="px-4 py-12 text-center sm:px-6 sm:py-16">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <Activity size={24} />
                  </div>

                  <h3 className="font-medium text-slate-700">
                    No readings found
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    No glucose readings were recorded for this date.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Time Slot
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Glucose Value
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Date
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
                            {formatDate(reading.reading_date)}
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

export default DailyReport;