import { useParams } from "react-router-dom";
import { useState } from "react";

export default function BillDetails() {

  const { billNumber } = useParams();

  const [reportFile, setReportFile] =
    useState(null);

  const bills =
    JSON.parse(localStorage.getItem("bills")) || [];

  // Upload Report

  const uploadReport = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      const updatedBills = bills.map((b) => {

        if (b.billNumber === billNumber) {

          return {
            ...b,
            report: reader.result,
            status: "Completed",
          };

        }

        return b;

      });

      localStorage.setItem(
        "bills",
        JSON.stringify(updatedBills)
      );

      setReportFile(reader.result);

      alert("Report Uploaded ✅");

    };

    reader.readAsDataURL(file);

  };

  // Find Bill

  const bill = bills.find(
    (b) => b.billNumber === billNumber
  );

  const existingReport = bill?.report;

  // Bill Not Found

  if (!bill) {

    return (
      <div className="p-6">

        <h1 className="text-3xl font-bold">
          Bill Not Found
        </h1>

      </div>
    );

  }

  return (
    <div className="p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-4xl font-bold">
            Invoice Details
          </h1>

          <p className="text-gray-500 mt-2">
            Bill Number: {bill.billNumber}
          </p>

        </div>

        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Print Invoice
        </button>

      </div>

      {/* Upload Report */}

      <div className="flex gap-4 mb-6">

        <label className="bg-green-600 text-white px-5 py-3 rounded-xl cursor-pointer">

          Upload Report

          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={uploadReport}
          />

        </label>

        {existingReport && (

          <a
            href={existingReport}
            target="_blank"
            rel="noreferrer"
            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            Open Report
          </a>

        )}

      </div>

      {/* Invoice */}

      <div className="bg-white p-8 rounded-2xl border">

        {/* Top */}

        <div className="text-center border-b pb-4">

          <h1 className="text-3xl font-bold text-blue-600">
            Aryan Labs
          </h1>

          <p className="text-gray-500 mt-2">
            Pathology & Diagnostic Center
          </p>

        </div>

        {/* Patient */}

        <div className="grid grid-cols-2 gap-6 mt-6">

          <div>

            <p>
              <strong>Patient ID:</strong>{" "}
              {bill.patientId}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {bill.patientData.firstName}{" "}
              {bill.patientData.lastName}
            </p>

            <p>
              <strong>Mobile:</strong>{" "}
              {bill.patientData.mobile}
            </p>

          </div>

          <div>

            <p>
              <strong>Bill No:</strong>{" "}
              {bill.billNumber}
            </p>

            <p>
              <strong>Gender:</strong>{" "}
              {bill.patientData.gender}
            </p>

            <p>
              <strong>Age:</strong>{" "}
              {bill.patientData.age}
            </p>

            <p className="mt-2">

              <strong>Status:</strong>{" "}

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ml-2
                ${
                  bill.status === "Completed"
                    ? "bg-green-100 text-green-600"

                    : bill.status === "Processing"
                    ? "bg-yellow-100 text-yellow-600"

                    : "bg-red-100 text-red-600"
                }`}
              >
                {bill.status || "Pending"}
              </span>

            </p>

          </div>

        </div>

        {/* Tests */}

        <div className="mt-8">

          <table className="w-full border">

            <thead className="bg-gray-100">

              <tr>

                <th className="border p-3 text-left">
                  Test
                </th>

                <th className="border p-3 text-left">
                  Amount
                </th>

              </tr>

            </thead>

            <tbody>

              {bill.selectedTests.map((test, index) => (

                <tr key={index}>

                  <td className="border p-3">
                    {test.name}
                  </td>

                  <td className="border p-3">
                    ₹{test.price}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Total */}

        <div className="mt-6 text-right">

          <h2 className="text-2xl font-bold text-blue-600">
            Total: ₹{bill.grandTotal.toFixed(2)}
          </h2>

        </div>

      </div>

    </div>
  );
}