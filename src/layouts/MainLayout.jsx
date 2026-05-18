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

  // ===================================
  // LAB DATA
  // ===================================

  const lab =
    JSON.parse(

      localStorage.getItem(
        "lab"
      )

    );

  // ===================================
  // SOFTWARE CHECKS
  // ===================================

  useEffect(() => {

    checkLabStatus();

    checkForUpdates();

    fetchSoftwareConfig();

    const interval =
      setInterval(() => {

        checkLabStatus();

      }, 10000);

    return () =>
      clearInterval(interval);

  }, []);

  // ===================================
  // LOGOUT
  // ===================================

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "lab"
    );

    localStorage.removeItem(
      "deviceId"
    );

    navigate("/login");

  };

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div className="w-72 bg-white shadow-2xl p-5 flex flex-col justify-between">

        {/* TOP */}

        <div>

          {/* LOGO */}

          <div className="mb-8">

            <h1 className="text-4xl font-black text-blue-600">

              1XPLUS

            </h1>

            <p className="text-sm text-gray-400 mt-1">

              Pathology Lab Software

            </p>

          </div>

          {/* MENU */}

          <Sidebar />

        </div>

        {/* BOTTOM */}

        <div className="mt-10 border-t pt-5">

          {/* LAB INFO */}

          <p className="text-sm text-gray-400">

            Logged in as

          </p>

          <h2 className="text-lg font-bold text-blue-600 mt-1">

            {lab?.labName ||
              "1XPLUS LAB"}

          </h2>

          <p className="text-sm text-gray-500 mt-1 break-all">

            {lab?.email}

          </p>

          {/* PLAN */}

          <div className="mt-5 bg-gray-100 rounded-2xl p-4">

            <p className="text-sm text-gray-500">

              Subscription Plan

            </p>

            <h3 className="text-xl font-bold capitalize text-green-600 mt-1">

              {lab?.planType ||
                "Starter"}

            </h3>

            <p className="text-sm text-gray-500 mt-3">

              License Key

            </p>

            <p className="text-xs break-all text-blue-600 mt-1">

              {lab?.licenseKey ||
                "N/A"}

            </p>

          </div>

          {/* LOGOUT */}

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