import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Billing() {

  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    const savedBills =
      JSON.parse(localStorage.getItem("bills")) || [];

    setBills(savedBills);

  }, []);

  // Update Status

  const updateStatus = (index, status) => {

    const updatedBills = [...bills];

    updatedBills[index].status = status;

    setBills(updatedBills);

    localStorage.setItem(
      "bills",
      JSON.stringify(updatedBills)
    );

  };

  // Search Filter

  const filteredBills = bills.filter((bill) => {

    const patientName =
      `${bill?.patientData?.firstName || ""} ${bill?.patientData?.lastName || ""}`;

    const mobile =
      bill?.patientData?.mobile || "";

    const billNo =
      bill?.billNumber || "";

    return (
      patientName
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      mobile.includes(search) ||

      billNo
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  });

  return (
    <div className="p-6">

      {/* Header */}

      <div className="mb-6">

        <h1 className="text-4xl font-bold">
          Billing Records
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all pathology bills
        </p>

      </div>

      {/* Search */}

      <div className="bg-white p-4 rounded-2xl border mb-6">

        <input
          type="text"
          placeholder="Search by Bill No, Name or Mobile"
          className="w-full border p-3 rounded-xl"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl border overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Bill No
              </th>

              <th className="text-left p-4">
                Patient
              </th>

              <th className="text-left p-4">
                Mobile
              </th>

              <th className="text-left p-4">
                Tests
              </th>

              <th className="text-left p-4">
                Total
              </th>

              <th className="text-left p-4">
                Status
              </th>

              <th className="text-left p-4">
                Update
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredBills.length > 0 ? (

              filteredBills.map((bill, index) => (

                <tr
                  key={index}
                  className="border-t hover:bg-gray-50"
                >

                  {/* Bill Number */}

                  <td className="p-4">

                    <Link
                      to={`/bill/${bill.billNumber}`}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      {bill.billNumber}
                    </Link>

                  </td>

                  {/* Patient */}

                  <td className="p-4">
                    {bill?.patientData?.firstName}{" "}
                    {bill?.patientData?.lastName}
                  </td>

                  {/* Mobile */}

                  <td className="p-4">
                    {bill?.patientData?.mobile}
                  </td>

                  {/* Tests */}

                  <td className="p-4">
                    {bill?.selectedTests?.length || 0}
                  </td>

                  {/* Total */}

                  <td className="p-4 text-green-600 font-semibold">
                    ₹{bill?.grandTotal?.toFixed(2)}
                  </td>

                  {/* Status */}

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                      ${
                        bill.status === "Completed"
                          ? "bg-green-100 text-green-600"

                          : bill.status === "Processing"
                          ? "bg-yellow-100 text-yellow-600"

                          : bill.status === "Delivered"
                          ? "bg-blue-100 text-blue-600"

                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {bill.status || "Pending"}
                    </span>

                  </td>

                  {/* Update Status */}

                  <td className="p-4">

                    <select
                      value={bill.status || "Pending"}
                      onChange={(e) =>
                        updateStatus(index, e.target.value)
                      }
                      className="border p-2 rounded-lg"
                    >

                      <option>Pending</option>

                      <option>Sample Collected</option>

                      <option>Processing</option>

                      <option>Completed</option>

                      <option>Delivered</option>

                    </select>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="text-center p-10 text-gray-500"
                >
                  No Bills Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}