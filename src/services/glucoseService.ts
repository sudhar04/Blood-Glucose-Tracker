import api from "./api";

export type ReadingSlot =
  | "morning"
  | "after_breakfast"
  | "after_lunch"
  | "after_dinner";

export interface GlucoseReading {
  id: number;
  glucose_value: number;
  reading_slot: ReadingSlot;
  reading_date: string;
  notes?: string | null;
  created_at?: string;
}

export interface CreateReadingData {
  glucose_value: number;
  reading_slot: ReadingSlot;
  reading_date: string;
  notes?: string;
}

interface ReadingResponse {
  message: string;
  data: GlucoseReading;
}

export const getReadings = async (): Promise<GlucoseReading[]> => {
  const response = await api.get("/glucose");
  return response.data;
};

export const createReading = async (
  data: CreateReadingData
): Promise<GlucoseReading> => {
  const response = await api.post<ReadingResponse>("/glucose", data);
  return response.data.data;
};

export const updateReading = async (
  id: number,
  data: Partial<CreateReadingData>
): Promise<GlucoseReading> => {
  const response = await api.patch(`/glucose/${id}`, data);
  return response.data.data ?? response.data;
};

export const deleteReading = async (id: number): Promise<void> => {
  await api.delete(`/glucose/${id}`);
};