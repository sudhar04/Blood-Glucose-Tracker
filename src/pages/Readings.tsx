import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  Search,
  RefreshCw,
  LayoutDashboard,
} from "lucide-react";
import { getReadings, type GlucoseReading, type ReadingSlot } from "../services/glucoseService";

function normalizeDate(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(value);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date: string) {
  if (!date) return "-";

  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}

const slots: ReadingSlot[] = [
  "morning",
  "after_breakfast",
  "after_lunch",
  "after_dinner",
];

function Readings() {
  const navigate = useNavigate();
  const [readings, setReadings] = useState<GlucoseReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchDate, setSearchDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  async function loadReadings() {
    try {
      setLoading(true);
      setError("");

      const data = await getReadings();

      setReadings(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load readings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReadings();
  }, []);

  const filteredReadings = useMemo(() => {
    return readings
      .filter((reading) => {
        const date = normalizeDate(reading.reading_date);

        const matchesDate =
          !searchDate || date === searchDate;

        const matchesSlot =
          !selectedSlot || reading.reading_slot === selectedSlot;

        return matchesDate && matchesSlot;
      })
      .sort((a, b) => {
        const dateComparison =
          normalizeDate(b.reading_date).localeCompare(
            normalizeDate(a.reading_date)
          );

        if (dateComparison !== 0) {
          return dateComparison;
        }

        return slots.indexOf(a.reading_slot) -
          slots.indexOf(b.reading_slot);
      });
  }, [readings, searchDate, selectedSlot]);

  const validGlucoseValues = filteredReadings
  .map((reading) => Number(reading.glucose_value))
  .filter((value) => Number.isFinite(value));

  const average = validGlucoseValues.length
    ? (
        validGlucoseValues.reduce((total, value) => total + value, 0) /
        validGlucoseValues.length
      ).toFixed(1)
    : "—";

  return (
    <div className="min-h-screen bg-[#F7F9FC] p-4 text-slate-800 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            All Readings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and filter your glucose reading history.
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
        <button
            onClick={() => navigate("/")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:flex-none sm:px-4"
        >
            <LayoutDashboard size={16} />
            Dashboard
        </button>

        <button
            onClick={loadReadings}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:flex-none sm:px-4"
        >
            <RefreshCw size={16} />
            Refresh
        </button>
</div>
      </div>

      {/* Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Total filtered readings
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Activity size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            {filteredReadings.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Average glucose
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Activity size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            {average}
            <span className="ml-2 text-sm font-normal text-slate-400">
              mg/dL
            </span>
          </h2>
        </div>
      </div>

      {/* Filters */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="mb-4 flex items-center gap-2">
          <Search size={18} className="text-slate-400" />

          <h3 className="font-semibold text-slate-800">
            Filters
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {/* Date filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Filter by date
            </label>

            <div className="relative">
              <CalendarDays
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Slot filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Filter by time slot
            </label>

            <select
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500"
            >
              <option value="">All time slots</option>

              {slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          {/* Clear */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchDate("");
                setSelectedSlot("");
              }}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Clear filters
            </button>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Reading history
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Your saved glucose records
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-500">
            Loading readings...
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-500">
            {error}
          </div>
        ) : filteredReadings.length === 0 ? (
          <div className="py-16 text-center">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Activity size={22} />
            </div>

            <p className="font-medium text-slate-700">
              No readings found
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Try changing or clearing your filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">

              <thead className="border-y border-slate-100 bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Time slot
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Glucose
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Recorded time
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredReadings.map((reading) => (
                  <tr
                    key={reading.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {formatDate(normalizeDate(reading.reading_date))}
                    </td>

                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                      {reading.reading_slot.replace(/_/g, " ")}
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                        {reading.glucose_value} mg/dL
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {reading.created_at
                        ? new Date(reading.created_at).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "numeric",
                              minute: "2-digit",
                            }
                          )
                        : "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-slate-100 px-4 py-4 text-sm text-slate-400 sm:px-5">
          Showing {filteredReadings.length} reading(s)
        </div>
      </section>
    </div>
  );
}

export default Readings;
