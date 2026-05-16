import { useParams } from "react-router-dom";
import reportTemplates from "../data/reportTemplates";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ViewReport() {

  const { index } = useParams();

  const reports =
    JSON.parse(localStorage.getItem("reports")) || [];

  const report = reports[index];

  const letterhead =
    localStorage.getItem("letterhead");

  if (!report) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold">
          Report Not Found
        </h1>
      </div>
    );
  }

  const downloadPDF = async () => {

    const input =
      document.getElementById("report");

    const canvas =
      await html2canvas(input);

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "p",
      "mm",
      "a4"
    );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      `${report.billNumber}-report.pdf`
    );

  };

  const sendWhatsApp = () => {

    const message = `
Aryan Labs

Hello ${report.patient.firstName},

Your pathology report is ready.

Bill Number: ${report.billNumber}

Thank you for choosing Aryan Labs.
`;

    const whatsappURL =
      `https://wa.me/91${report.patient.mobile}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank"
    );

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <div
        id="report"
        className="max-w-4xl mx-auto bg-white border rounded-2xl p-10"
      >

        {/* Letterhead */}

        {letterhead && (

          <img
            src={letterhead}
            alt="Letterhead"
            className="w-full mb-6 rounded-xl"
          />

        )}

        {/* Header */}

        <div className="text-center border-b pb-6">

          <h1 className="text-4xl font-bold text-blue-600">
            Aryan Labs
          </h1>

          <p className="text-gray-500 mt-2">
            Pathology & Diagnostic Center
          </p>

        </div>

        {/* Patient Details */}

        <div className="grid grid-cols-2 gap-6 mt-8">

          <div>

            <p>
              <strong>Patient:</strong>{" "}
              {report.patient.firstName}{" "}
              {report.patient.lastName}
            </p>

            <p>
              <strong>Mobile:</strong>{" "}
              {report.patient.mobile}
            </p>

          </div>

          <div>

            <p>
              <strong>Bill Number:</strong>{" "}
              {report.billNumber}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(
                report.createdAt
              ).toLocaleDateString()}
            </p>

          </div>

        </div>

        {/* Report Table */}

        <div className="mt-10 overflow-x-auto">

          <table className="w-full border border-gray-300">

            <thead className="bg-gray-100">

              <tr>

                <th className="border p-4 text-left">
                  Parameter
                </th>

                <th className="border p-4 text-left">
                  Result
                </th>

                <th className="border p-4 text-left">
                  Normal Range
                </th>

              </tr>

            </thead>

            <tbody>

              {report.tests?.map((test, index) => {

                const template =
                  reportTemplates[test.name];

                if (!template) return null;

                return (

                  <>
                    <tr key={index}>

                      <td
                        colSpan="3"
                        className="bg-blue-50 p-4 font-bold text-blue-600 text-xl"
                      >
                        {test.name}
                      </td>

                    </tr>

                    {template.map((item, idx) => (

                      <tr key={`${index}-${idx}`}>

                        <td className="border p-4">
                          {item.parameter}
                        </td>

                        <td className="border p-4">

                          {
                            report.results[
                              `${test.name}-${item.parameter}`
                            ]
                          }

                        </td>

                        <td className="border p-4">
                          {item.range}
                        </td>

                      </tr>

                    ))}

                  </>

                );

              })}

            </tbody>

          </table>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-10 flex justify-center gap-4 print:hidden">

        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Print Report
        </button>

        <button
          onClick={downloadPDF}
          className="bg-green-600 text-white px-6 py-3 rounded-xl"
        >
          Download PDF
        </button>

        <button
          onClick={sendWhatsApp}
          className="bg-green-500 text-white px-6 py-3 rounded-xl"
        >
          Send WhatsApp
        </button>

      </div>

    </div>

  );

}