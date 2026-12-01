import api from "./api";

export const getDailyReport = async (date: string) => {
  const response = await api.get(`/reports/daily?date=${date}`);
  return response.data;
};

export const getMonthToDateReport = async (date: string) => {
  const response = await api.get(`/reports/month-to-date?date=${date}`);
  return response.data;
};

export const getPreviousMonthReport = async (date: string) => {
  const response = await api.get(`/reports/previous-month?date=${date}`);
  return response.data;
};