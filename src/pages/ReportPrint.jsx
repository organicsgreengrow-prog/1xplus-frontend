import {
  useLocation,
} from "react-router-dom";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ReportPrint() {

  const location =
    useLocation();

  const report =
    location.state;

  const reportRef =
    useRef();

  const [labSettings, setLabSettings] =
    useState(null);

  useEffect(() => {

    const savedSettings =

      JSON.parse(
        localStorage.getItem(
          "labSettings"
        )
      );

    if (savedSettings) {

      setLabSettings(
        savedSettings
      );

    }

  }, []);

  // PRINT

  const printReport = () => {

    window.print();

  };

  // PDF DOWNLOAD

  const downloadPDF = async () => {

    const input =
      reportRef.current;

    const canvas =

      await html2canvas(input);

    const imgData =

      canvas.toDataURL(
        "image/png"
      );

    const pdf =
      new jsPDF(

        "p",
        "mm",
        "a4"

      );

    const pdfWidth =
      210;

    const pdfHeight =

      (
        canvas.height *
        pdfWidth
      ) / canvas.width;

    pdf.addImage(

      imgData,

      "PNG",

      0,
      0,

      pdfWidth,
      pdfHeight

    );

    pdf.save(

      `${report.patientId}_Report.pdf`

    );

  };

  // WHATSAPP

  const sendWhatsApp = () => {

    const patientName =

      `${report.patientData?.firstName || ""}
      ${report.patientData?.lastName || ""}`;

    const mobile =

      report.patientData?.mobile || "";

    const message =

      `Hello ${patientName},

Your pathology report is ready.

Patient ID: ${report.patientId}

Thank you`;

    const url =

      `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;

    window.open(url);

  };

  // NO REPORT

  if (!report) {

    return (

      <div className="p-10">

        <h1 className="text-5xl font-bold text-red-600">

          No Report Data Found

        </h1>

      </div>

    );

  }

  return (

    <div className="bg-gray-300 min-h-screen py-10">

      {/* TOP BUTTONS */}

      <div className="w-[210mm] mx-auto mb-6 flex gap-4 justify-end print:hidden">

        <button
          onClick={printReport}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-bold"
        >

          Print Report

        </button>

        <button
          onClick={downloadPDF}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl text-lg font-bold"
        >

          Download PDF

        </button>

        <button
          onClick={sendWhatsApp}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl text-lg font-bold"
        >

          WhatsApp

        </button>

      </div>

      {/* A4 PAGE */}

      <div
        ref={reportRef}
        className="w-[210mm] min-h-[297mm] mx-auto shadow-2xl px-14 py-10 bg-cover bg-center relative"
        style={{

          backgroundImage:
            labSettings?.letterhead

              ? `url(${labSettings.letterhead})`

              : "none",

          backgroundSize:
            "cover",

        }}
      >

        {/* TOP SPACE */}

        <div className="h-[230px]"></div>

        {/* PATIENT DETAILS */}

        <div className="mb-10">

          <div className="grid grid-cols-2 gap-x-20 gap-y-4 text-sm">

            <div>

              <p className="font-semibold text-sm">

                Patient Name

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {report.patientData?.firstName}
                {" "}
                {report.patientData?.lastName}

              </p>

            </div>

            <div>

              <p className="font-semibold text-sm">

                Patient ID

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {report.patientId}

              </p>

            </div>

            <div>

              <p className="font-semibold text-sm">

                Bill Number

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {report.billNumber}

              </p>

            </div>

            <div>

              <p className="font-semibold text-sm">

                Mobile Number

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {report.patientData?.mobile}

              </p>

            </div>

            <div>

              <p className="font-semibold text-sm">

                Age / Gender

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {report.patientData?.age}
                {" / "}
                {report.patientData?.gender}

              </p>

            </div>

            <div>

              <p className="font-semibold text-sm">

                Report Date

              </p>

              <p className="text-gray-800 text-sm mt-1">

                {new Date(
                  report.createdAt
                ).toLocaleDateString()}

              </p>

            </div>

          </div>

        </div>

        {/* TEST RESULTS */}

        <div>

          <h2 className="text-3xl font-bold mb-6 text-blue-700">

            Test Results

          </h2>

          <div className="space-y-6">

            {report.tests?.map((test) => (

              <div
                key={test.id}
                className="border border-gray-300 overflow-hidden bg-white/70"
              >

                {/* TEST NAME */}

                <div className="bg-gray-100 px-6 py-3 border-b">

                  <h3 className="text-lg font-bold text-gray-800">

                    {test.testName}

                  </h3>

                </div>

                {/* RESULT TABLE */}

                <table className="w-full text-sm">

                  <thead>

                    <tr className="border-b bg-gray-50">

                      <th className="text-left p-3">

                        Parameter

                      </th>

                      <th className="text-left p-3">

                        Result

                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {Object.keys(report.results || {})
                      .filter((key) =>
                        key.startsWith(
                          test.testName + "_"
                        )
                      )
                      .map((key, index) => (

                        <tr
                          key={index}
                          className="border-b"
                        >

                          <td className="p-3">

                            {key.replace(
                              `${test.testName}_`,
                              ""
                            )}

                          </td>

                          <td className="p-3 font-semibold">

                            {report.results[key]}

                          </td>

                        </tr>

                      ))}

                  </tbody>

                </table>

              </div>

            ))}

          </div>

        </div>

        {/* SIGNATURE */}

        <div className="mt-24 flex justify-end">

          <div className="text-center">

            {labSettings?.signature && (

              <img
                src={
                  labSettings.signature
                }
                alt="Signature"
                className="w-44 object-contain"
              />

            )}

            <p className="font-semibold text-sm">

              {labSettings?.doctorName}

            </p>

          </div>

        </div>

        {/* FOOTER */}

        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-700">

          Powered By
          {" "}
          <span className="font-bold">

            1XPLUS SOFTWARES

          </span>

          {" | "}
          Contact:
          {" "}
          9119151541

        </div>

      </div>

    </div>

  );

}