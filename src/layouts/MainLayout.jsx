import {
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";

import {
  checkLabStatus,
} from "../utils/checkAuth";

import {
  checkForUpdates,
} from "../utils/checkForUpdates";

import {
  fetchSoftwareConfig,
} from "../utils/fetchSoftwareConfig";

export default function MainLayout() {

  const navigate =
    useNavigate();

  // CHECK LAB STATUS

  useEffect(() => {

    checkLabStatus();
    checkForUpdates();

    const interval =
      setInterval(() => {

        checkLabStatus();

      }, 10000);

    return () =>
      clearInterval(interval);

  }, []);

  // LOGOUT

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "lab"
    );

    navigate("/login");

  };

  // LAB DATA

  const lab =
    JSON.parse(
      localStorage.getItem(
        "lab"
      )
    );

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div className="w-72 bg-white shadow-xl p-5 flex flex-col justify-between">

        <div>

          <Sidebar />

        </div>

        {/* LAB INFO */}

        <div className="mt-10 border-t pt-5">

          <p className="text-sm text-gray-400">

            Logged in as

          </p>

          <h2 className="text-lg font-bold text-blue-600 mt-1">

            {lab?.labName || "1XPLUS LAB"}

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            {lab?.email}
          </p>

          {/* LOGOUT BUTTON */}

          <button
            onClick={logout}
            className="w-full mt-5 bg-red-600 hover:bg-red-700 transition-all text-white py-3 rounded-2xl font-semibold"
          >

            Logout

          </button>

        </div>

      </div>

      {/* PAGE CONTENT */}

      <div className="flex-1 p-8 overflow-y-auto">

        <Outlet />

      </div>

    </div>

  );

}