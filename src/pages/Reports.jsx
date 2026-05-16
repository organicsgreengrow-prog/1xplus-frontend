import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

export default function Reports() {

  const navigate =
    useNavigate();

  const [reports, setReports] =
    useState([]);

  const [search, setSearch] =
    useState("");

  // LOAD REPORTS

  useEffect(() => {

    const savedReports =
      loadLabData("reports");

    setReports(savedReports);

  }, []);

  // FILTER REPORTS

  const filteredReports =

    reports.filter((report) => {

      const fullName =

        `${report.patientData?.firstName || ""}
        ${report.patientData?.lastName || ""}`

          .toLowerCase();

      return (

        fullName.includes(
          search.toLowerCase()
        ) ||

        report.patientId
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        report.billNumber
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        report.patientData?.mobile
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )

      );

    });

  // DELETE REPORT

  const deleteReport = (
    indexToDelete
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this report?"
      );

    if (!confirmDelete)
      return;

    const updatedReports =

      reports.filter(

        (_, index) =>

          index !==
          indexToDelete

      );

    setReports(
      updatedReports
    );

    saveLabData(
      "reports",
      updatedReports
    );

    alert(
      "Report Deleted ✅"
    );

  };

  // WHATSAPP

  const sendWhatsApp = (
    report
  ) => {

    const patientName =

      `${report.patientData?.firstName || ""}
      ${report.patientData?.lastName || ""}`;

    const mobile =

      report.patientData?.mobile || "";

    const message =

      `Hello ${patientName},

Your pathology report is ready.

Patient ID: ${report.patientId}

Thank you,
1XPLUS`;

    const url =

      `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;

    window.open(url);

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Reports

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage pathology reports

        </p>

      </div>

      {/* SEARCH */}

      <div className="bg-white rounded-3xl shadow p-6 mb-10">

        <input
          type="text"
          placeholder="Search by patient name, mobile, patient ID or bill number"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border p-4 rounded-2xl w-full"
        />

      </div>

      {/* REPORTS */}

      <div className="space-y-6">

        {filteredReports.length === 0 ? (

          <div className="bg-white rounded-3xl shadow p-8">

            <p className="text-gray-500 text-lg">

              No reports found

            </p>

          </div>

        ) : (

          filteredReports
            .slice()
            .reverse()
            .map((report, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow p-8"
              >

                {/* TOP */}

                <div className="flex justify-between items-center mb-8">

                  <div>

                    <h2 className="text-3xl font-bold">

                      {report.patientData?.firstName}
                      {" "}
                      {report.patientData?.lastName}

                    </h2>

                    <p className="text-gray-500 mt-2">

                      Patient ID:
                      {" "}
                      {report.patientId}

                    </p>

                  </div>

                  <div className="text-right">

                    <span className="bg-green-100 text-green-700 px-6 py-3 rounded-2xl font-bold">

                      {report.status || "Completed"}

                    </span>

                  </div>

                </div>

                {/* DETAILS */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                  <div>

                    <p className="font-bold">

                      Bill Number

                    </p>

                    <p className="text-gray-600 mt-2">

                      {report.billNumber}

                    </p>

                  </div>

                  <div>

                    <p className="font-bold">

                      Mobile

                    </p>

                    <p className="text-gray-600 mt-2">

                      {report.patientData?.mobile}

                    </p>

                  </div>

                  <div>

                    <p className="font-bold">

                      Age

                    </p>

                    <p className="text-gray-600 mt-2">

                      {report.patientData?.age}

                    </p>

                  </div>

                  <div>

                    <p className="font-bold">

                      Date

                    </p>

                    <p className="text-gray-600 mt-2">

                      {new Date(
                        report.createdAt
                      ).toLocaleDateString()}

                    </p>

                  </div>

                </div>

                {/* TEST RESULTS */}

                <div className="mt-10">

                  <h3 className="text-2xl font-bold mb-6">

                    Report Results

                  </h3>

                  <div className="space-y-6">

                    {report.tests?.map((test) => (

                      <div
                        key={test.id}
                        className="border rounded-2xl p-6"
                      >

                        <h4 className="text-xl font-bold mb-4 text-blue-600">

                          {test.testName}

                        </h4>

                        <div className="space-y-3">

                          {Object.keys(report.results || {})
                            .filter((key) =>
                              key.startsWith(
                                test.testName + "_"
                              )
                            )
                            .map((key, index) => (

                              <div
                                key={index}
                                className="flex justify-between border-b pb-2"
                              >

                                <p className="font-medium">

                                  {key.replace(
                                    `${test.testName}_`,
                                    ""
                                  )}

                                </p>

                                <p className="font-bold text-blue-600">

                                  {report.results[key]}

                                </p>

                              </div>

                            ))}

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

                {/* ACTION BUTTONS */}

                <div className="mt-10 flex flex-wrap gap-4">

                  <button
                    onClick={() =>

                      navigate(

                        "/report-print",

                        {
                          state: report,
                        }

                      )

                    }
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
                  >

                    Open Report

                  </button>

                  <button
                    onClick={() =>
                      sendWhatsApp(
                        report
                      )
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-bold"
                  >

                    WhatsApp

                  </button>

                  <button
                    onClick={() =>
                      deleteReport(
                        reports.indexOf(
                          report
                        )
                      )
                    }
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-bold"
                  >

                    Delete

                  </button>

                </div>

              </div>

            ))

        )}

      </div>

    </div>

  );

}