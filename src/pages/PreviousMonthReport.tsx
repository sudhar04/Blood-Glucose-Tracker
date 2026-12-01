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
import { useNavigate } from "react-router-dom";
import { getPreviousMonthReport } from "../services/reportService";

interface ReportReading {
  id: number;
  glucose_value: number;
  reading_slot: string;
  reading_date: string;
  notes?: string | null;
  created_at?: string;
}

interface PreviousMonthReportData {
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

function PreviousMonthReport() {
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = useState(0);

  const [date, setDate] = useState(getTodayDate());
  const [report, setReport] =
    useState<PreviousMonthReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReport() {
      try {
        setLoading(true);
        setError("");

        const response = await getPreviousMonthReport(date);

        setReport(response.data);
      } catch (err: any) {
        console.error("Previous month report error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load previous month report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [date, refreshKey]);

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

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
            {/* Keep your existing report icon and title here */}
            <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                Previous Month Report
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                Review your glucose activity from the previous month.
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
            htmlFor="previous-report-date"
            className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700"
          >
            <CalendarDays size={18} className="text-emerald-600" />
            Select Reference Date
          </label>

          <input
            id="previous-report-date"
            type="date"
            value={date}
            max={getTodayDate()}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:max-w-xs"
          />

          <p className="mt-2 text-sm text-slate-400">
            Report will show the month before the selected date.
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
                Loading previous month report...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-600">{error}</p>
          </div>
        )}

        {/* Report */}
        {!loading && !error && report && (
          <>
            {/* Reporting Period */}
            <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 sm:p-5">
              <p className="text-sm font-medium text-emerald-700">
                Reporting period
              </p>

              <p className="mt-2 font-semibold text-slate-800">
                {formatDate(report.startDate)} – {formatDate(report.endDate)}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Previous month statistics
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

            {/* Reading History */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-100 p-4 sm:p-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Previous Month Reading History
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  All readings recorded during the previous month.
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

export default PreviousMonthReport;