import {
  useEffect,
  useState,
} from "react";

import {
  loadLabData,
} from "../utils/storage";

export default function Dashboard() {

  const [bills, setBills] =
    useState([]);

  const [reports, setReports] =
    useState([]);

  useEffect(() => {

    const savedBills =
      loadLabData("bills");

    const savedReports =
      loadLabData("reports");

    setBills(savedBills);

    setReports(savedReports);

  }, []);

  // TOTALS

  const totalPatients =
    bills.length;

  const totalBills =
    bills.length;

  const totalReports =
    reports.length;

  const totalRevenue =

    bills.reduce(

      (total, bill) =>

        total +
        Number(
          bill.grandTotal || 0
        ),

      0

    );

  const totalGST =

    bills.reduce(

      (total, bill) =>

        total +
        Number(
          bill.gstAmount || 0
        ),

      0

    );

  // TODAY SALES

  const todayDate =
    new Date().toLocaleDateString();

  const todaySales =

    bills
      .filter(

        (bill) =>

          new Date(
            bill.createdAt
          ).toLocaleDateString() ===
          todayDate

      )

      .reduce(

        (total, bill) =>

          total +
          Number(
            bill.grandTotal || 0
          ),

        0

      );

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Dashboard

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          1XPLUS Pathology Lab Software

        </p>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Total Patients

          </p>

          <h2 className="text-5xl font-bold text-blue-600 mt-4">

            {totalPatients}

          </h2>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Total Bills

          </p>

          <h2 className="text-5xl font-bold text-purple-600 mt-4">

            {totalBills}

          </h2>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Total Reports

          </p>

          <h2 className="text-5xl font-bold text-orange-600 mt-4">

            {totalReports}

          </h2>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Total Revenue

          </p>

          <h2 className="text-5xl font-bold text-green-600 mt-4">

            ₹{totalRevenue.toFixed(2)}

          </h2>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Total GST

          </p>

          <h2 className="text-5xl font-bold text-red-600 mt-4">

            ₹{totalGST.toFixed(2)}

          </h2>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <p className="text-gray-500 text-lg">

            Today Sales

          </p>

          <h2 className="text-5xl font-bold text-indigo-600 mt-4">

            ₹{todaySales.toFixed(2)}

          </h2>

        </div>

      </div>

      {/* RECENT BILLS */}

      <div className="bg-white rounded-3xl shadow mt-10 p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            Recent Bills

          </h2>

          <span className="bg-blue-100 text-blue-700 px-6 py-3 rounded-2xl font-bold">

            {bills.length} Bills

          </span>

        </div>

        {bills.length === 0 ? (

          <p className="text-gray-500">

            No bills created yet

          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b bg-gray-50">

                  <th className="text-left py-4 px-4">

                    Bill No

                  </th>

                  <th className="text-left py-4 px-4">

                    Patient

                  </th>

                  <th className="text-left py-4 px-4">

                    Mobile

                  </th>

                  <th className="text-left py-4 px-4">

                    Tests

                  </th>

                  <th className="text-left py-4 px-4">

                    Total

                  </th>

                </tr>

              </thead>

              <tbody>

                {bills
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((bill, index) => (

                    <tr
                      key={index}
                      className="border-b"
                    >

                      <td className="py-4 px-4 font-bold">

                        {bill.billNumber}

                      </td>

                      <td className="py-4 px-4">

                        {bill.patientName}

                      </td>

                      <td className="py-4 px-4">

                        {bill.mobile}

                      </td>

                      <td className="py-4 px-4">

                        {bill.selectedTests?.length || 0}

                      </td>

                      <td className="py-4 px-4 text-green-600 font-bold">

                        ₹{bill.grandTotal}

                      </td>

                    </tr>

                  ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {/* RECENT REPORTS */}

      <div className="bg-white rounded-3xl shadow mt-10 p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            Recent Reports

          </h2>

          <span className="bg-green-100 text-green-700 px-6 py-3 rounded-2xl font-bold">

            {reports.length} Reports

          </span>

        </div>

        {reports.length === 0 ? (

          <p className="text-gray-500">

            No reports created yet

          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b bg-gray-50">

                  <th className="text-left py-4 px-4">

                    Patient ID

                  </th>

                  <th className="text-left py-4 px-4">

                    Patient

                  </th>

                  <th className="text-left py-4 px-4">

                    Mobile

                  </th>

                  <th className="text-left py-4 px-4">

                    Status

                  </th>

                </tr>

              </thead>

              <tbody>

                {reports
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((report, index) => (

                    <tr
                      key={index}
                      className="border-b"
                    >

                      <td className="py-4 px-4 font-bold">

                        {report.patientId}

                      </td>

                      <td className="py-4 px-4">

                        {report.patientData?.firstName}

                      </td>

                      <td className="py-4 px-4">

                        {report.patientData?.mobile}

                      </td>

                      <td className="py-4 px-4">

                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-bold">

                          {report.status || "Completed"}

                        </span>

                      </td>

                    </tr>

                  ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}