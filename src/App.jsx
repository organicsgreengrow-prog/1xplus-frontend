import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

// PAGES

import Dashboard from "./pages/Dashboard";
import NewBill from "./pages/NewBill";
import AddTest from "./pages/AddTest";
import Doctors from "./pages/Doctors";
import Agents from "./pages/Agents";
import CreateReport from "./pages/CreateReport";
import Reports from "./pages/Reports";
import GSTPanel from "./pages/GSTPanel";
import Settings from "./pages/Settings";
import ReportPrint from "./pages/ReportPrint";

// UPDATE CHECKER

import UpdateChecker from "./components/UpdateChecker";

// AUTH

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// PROTECTED ROUTE

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

  return (

    <>

      {/* SOFTWARE UPDATE CHECKER */}

      <UpdateChecker />

      <BrowserRouter>

        <Routes>

          {/* LOGIN */}

          <Route
            path="/login"
            element={<Login />}
          />

          {/* REGISTER */}

          <Route
            path="/register"
            element={<Register />}
          />

          {/* REPORT PRINT */}

          <Route
            path="/report-print"
            element={<ReportPrint />}
          />

          {/* MAIN SOFTWARE */}

          <Route
            path="/"
            element={

              <ProtectedRoute>

                <MainLayout />

              </ProtectedRoute>

            }
          >

            {/* DASHBOARD */}

            <Route
              index
              element={<Dashboard />}
            />

            {/* NEW BILL */}

            <Route
              path="new-bill"
              element={<NewBill />}
            />

            {/* TESTS */}

            <Route
              path="tests"
              element={<AddTest />}
            />

            {/* DOCTORS */}

            <Route
              path="doctors"
              element={<Doctors />}
            />

            {/* AGENTS */}

            <Route
              path="agents"
              element={<Agents />}
            />

            {/* CREATE REPORT */}

            <Route
              path="create-report"
              element={<CreateReport />}
            />

            {/* REPORTS */}

            <Route
              path="reports"
              element={<Reports />}
            />

            {/* GST */}

            <Route
              path="gst"
              element={<GSTPanel />}
            />

            {/* SETTINGS */}

            <Route
              path="settings"
              element={<Settings />}
            />

          </Route>

        </Routes>

      </BrowserRouter>

    </>

  );

}