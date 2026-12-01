import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MonthlyReport from "./pages/MonthlyReport";
import { useAuth } from "./context/AuthContext";
import PreviousMonthReport from "./pages/PreviousMonthReport";
import Readings from "./pages/Readings";
import DailyReport from "./pages/DailyReport";

const App = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />

        <p className="text-sm font-medium text-slate-600">
          Loading Sweety...
        </p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/" replace /> : <Login />
          }
        />

        <Route
          path="/"
          element={
            isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/readings"
          element={
            isAuthenticated ? (
              <Readings />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        <Route
          path="/reports/daily"
          element={
            isAuthenticated ? (
              <DailyReport />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/reports/monthly"
          element={
            isAuthenticated ? (
              <MonthlyReport />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/reports/previous-month"
          element={
            isAuthenticated ? (
              <PreviousMonthReport />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
