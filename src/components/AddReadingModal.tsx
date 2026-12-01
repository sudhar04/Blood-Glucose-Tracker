import { useState, type FormEvent } from "react";
import { X, Activity } from "lucide-react";

export type ReadingSlot =
  | "morning"
  | "after_breakfast"
  | "after_lunch"
  | "after_dinner";

export interface NewReading {
  value: number;
  date: string;
  slot: ReadingSlot;
}

interface AddReadingModalProps {
  onClose: () => void;
  onSubmit: (reading: NewReading) => void;
  initialReading?: NewReading;
}

const slots: ReadingSlot[] = [
  "morning",
  "after_breakfast",
  "after_lunch",
  "after_dinner",
];

function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function AddReadingModal({
  onClose,
  onSubmit,
  initialReading,
}: AddReadingModalProps) {
  const isEditing = !!initialReading;

  const [value, setValue] = useState(
    initialReading ? String(initialReading.value) : ""
  );

  const [date, setDate] = useState(
    initialReading?.date ?? getTodayDate()
  );

  const [slot, setSlot] = useState<ReadingSlot>(
    initialReading?.slot ?? "morning"
  );

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!value.trim()) {
      setError("Glucose value is required.");
      return;
    }

    const numericValue = Number(value);

    if (!Number.isInteger(numericValue)) {
      setError("Please enter a whole number.");
      return;
    }

    if (numericValue < 40 || numericValue > 600) {
      setError("Glucose value must be between 40 and 600 mg/dL.");
      return;
    }

    if (!date) {
      setError("Please select a date.");
      return;
    }

    if (date > getTodayDate()) {
      setError("Future dates are not allowed.");
      return;
    }

    onSubmit({
      value: numericValue,
      date,
      slot,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-3 backdrop-blur-sm sm:p-4">
      <div className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-6 md:p-7">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Activity size={22} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              {isEditing ? "Edit glucose reading" : "Add glucose reading"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? "Update your glucose reading."
                : "Record your blood glucose level."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Glucose value */}
          <div>
            <label
              htmlFor="glucoseValue"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Glucose value
            </label>

            <div className="relative">
              <input
                id="glucoseValue"
                type="number"
                min="40"
                max="600"
                step="1"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Enter glucose value"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-16 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                mg/dL
              </span>
            </div>
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="readingDate"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Date
            </label>

            <input
              id="readingDate"
              type="date"
              max={getTodayDate()}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          {/* Slot */}
          <div>
            <label
              htmlFor="readingSlot"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Time slot
            </label>

            <select
              id="readingSlot"
              value={slot}
              onChange={(event) => setSlot(event.target.value as ReadingSlot)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            >
              {slots.map((item) => (
                <option key={item} value={item}>
                  {item.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              {isEditing ? "Save changes" : "Save reading"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddReadingModal;
