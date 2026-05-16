import {
  useEffect,
  useState,
} from "react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export default function GSTPanel() {

  // GST SETTINGS

  const [gstSettings, setGstSettings] =
    useState({

      businessName: "",
      gstNumber: "",
      panNumber: "",
      stateCode: "",
      address: "",
      caWhatsapp: "",

    });

  // BILLS

  const [bills, setBills] =
    useState([]);

  // LOAD DATA

  useEffect(() => {

    const savedSettings =

      JSON.parse(
        localStorage.getItem(
          "gstSettings"
        )
      );

    if (savedSettings) {

      setGstSettings(
        savedSettings
      );

    }

    const savedBills =

      JSON.parse(
        localStorage.getItem(
          "bills"
        )
      ) || [];

    setBills(savedBills);

  }, []);

  // UPDATE FIELD

  const updateField = (
    field,
    value
  ) => {

    setGstSettings({

      ...gstSettings,

      [field]: value,

    });

  };

  // SAVE SETTINGS

  const saveSettings = () => {

    localStorage.setItem(

      "gstSettings",

      JSON.stringify(
        gstSettings
      )

    );

    alert(
      "GST Settings Saved ✅"
    );

  };

  // TOTALS

  const totalSales =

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

  const invoiceCount =
    bills.length;

  // PDF EXPORT

  const exportPDF = () => {

    const doc = new jsPDF();

    doc.text(
      "GST Monthly Report",
      14,
      20
    );

    doc.text(
      `Business: ${gstSettings.businessName}`,
      14,
      30
    );

    doc.text(
      `GST Number: ${gstSettings.gstNumber}`,
      14,
      38
    );

    autoTable(doc, {

      startY: 50,

      head: [[

        "Bill No",
        "Patient",
        "GST",
        "Total",

      ]],

      body: bills.map(
        (bill) => [

          bill.billNumber,
          bill.patientName,
          bill.gstAmount,
          bill.grandTotal,

        ]
      ),

    });

    doc.save(
      "GST_Report.pdf"
    );

  };

  // EXCEL EXPORT

  const exportExcel = () => {

    const worksheet =

      XLSX.utils.json_to_sheet(
        bills
      );

    const workbook =

      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(

      workbook,
      worksheet,
      "GST Report"

    );

    XLSX.writeFile(

      workbook,
      "GST_Report.xlsx"

    );

  };

  // WHATSAPP TO CA

  const sendToCA = () => {

    const message =

      `GST Monthly Summary

Business: ${gstSettings.businessName}

Total Sales: ₹${totalSales}

Total GST: ₹${totalGST}

Invoices: ${invoiceCount}`;

    const url =

      `https://wa.me/91${gstSettings.caWhatsapp}?text=${encodeURIComponent(message)}`;

    window.open(url);

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          GST Panel

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage GST settings and reports

        </p>

      </div>

      {/* SETTINGS */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <h2 className="text-3xl font-bold mb-8">

          GST Settings

        </h2>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Business Name"
            value={gstSettings.businessName}
            onChange={(e) =>
              updateField(
                "businessName",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="GST Number"
            value={gstSettings.gstNumber}
            onChange={(e) =>
              updateField(
                "gstNumber",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="PAN Number"
            value={gstSettings.panNumber}
            onChange={(e) =>
              updateField(
                "panNumber",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="State Code"
            value={gstSettings.stateCode}
            onChange={(e) =>
              updateField(
                "stateCode",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <textarea
            placeholder="Business Address"
            value={gstSettings.address}
            onChange={(e) =>
              updateField(
                "address",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl col-span-2"
            rows="4"
          ></textarea>

          <input
            type="text"
            placeholder="CA WhatsApp Number"
            value={gstSettings.caWhatsapp}
            onChange={(e) =>
              updateField(
                "caWhatsapp",
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

        </div>

        <button
          onClick={saveSettings}
          className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Save GST Settings

        </button>

      </div>

      {/* SUMMARY */}

      <div className="grid grid-cols-3 gap-8 mb-10">

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-xl font-bold text-gray-500">

            Total Sales

          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-4">

            ₹{totalSales.toFixed(2)}

          </p>

        </div>

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-xl font-bold text-gray-500">

            Total GST

          </h2>

          <p className="text-4xl font-bold text-green-600 mt-4">

            ₹{totalGST.toFixed(2)}

          </p>

        </div>

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-xl font-bold text-gray-500">

            Total Invoices

          </h2>

          <p className="text-4xl font-bold text-purple-600 mt-4">

            {invoiceCount}

          </p>

        </div>

      </div>

      {/* ACTION BUTTONS */}

      <div className="flex gap-4 mb-10">

        <button
          onClick={exportPDF}
          className="bg-red-600 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Export PDF

        </button>

        <button
          onClick={exportExcel}
          className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Export Excel

        </button>

        <button
          onClick={sendToCA}
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Send To CA

        </button>

      </div>

      {/* GSTR 3B */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <h2 className="text-3xl font-bold mb-6">

          GSTR-3B Summary

        </h2>

        <div className="grid grid-cols-2 gap-8">

          <div>

            <p className="text-gray-500">

              Taxable Value

            </p>

            <p className="text-3xl font-bold">

              ₹{totalSales.toFixed(2)}

            </p>

          </div>

          <div>

            <p className="text-gray-500">

              GST Liability

            </p>

            <p className="text-3xl font-bold">

              ₹{totalGST.toFixed(2)}

            </p>

          </div>

        </div>

      </div>

      {/* GST INVOICES */}

      <div className="bg-white rounded-3xl shadow p-8">

        <h2 className="text-3xl font-bold mb-8">

          GST Invoices

        </h2>

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100 border-b">

              <th className="p-4 text-left">

                Bill No

              </th>

              <th className="p-4 text-left">

                Patient

              </th>

              <th className="p-4 text-left">

                GST

              </th>

              <th className="p-4 text-left">

                Total

              </th>

            </tr>

          </thead>

          <tbody>

            {bills.map(
              (bill, index) => (

                <tr
                  key={index}
                  className="border-b"
                >

                  <td className="p-4">

                    {bill.billNumber}

                  </td>

                  <td className="p-4">

                    {bill.patientName}

                  </td>

                  <td className="p-4">

                    ₹
                    {Number(
                      bill.gstAmount || 0
                    ).toFixed(2)}

                  </td>

                  <td className="p-4">

                    ₹
                    {Number(
                      bill.grandTotal || 0
                    ).toFixed(2)}

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}