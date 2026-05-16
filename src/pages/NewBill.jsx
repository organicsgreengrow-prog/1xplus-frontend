import {
  useEffect,
  useState,
} from "react";

import {
  saveLabData,
  loadLabData,
} from "../utils/storage";

export default function NewBill() {

  // PATIENT DETAILS

  const [patientName, setPatientName] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [age, setAge] =
    useState("");

  const [gender, setGender] =
    useState("Male");

  const [address, setAddress] =
    useState("");

  // BILL INFO

  const [billNumber] =
    useState(

      "BILL-" +
      Math.floor(
        1000 + Math.random() * 9000
      )

    );

  const [patientId] =
    useState(

      "PAT-" +
      Math.floor(
        1000 + Math.random() * 9000
      )

    );

  // TESTS

  const [tests, setTests] =
    useState([]);

  const [selectedTest, setSelectedTest] =
    useState("");

  const [
    selectedTests,
    setSelectedTests,
  ] = useState([]);

  // DOCTORS & AGENTS

  const [doctors, setDoctors] =
    useState([]);

  const [agents, setAgents] =
    useState([]);

  const [doctor, setDoctor] =
    useState("");

  const [agent, setAgent] =
    useState("");

  // PAYMENT

  const [paymentMode, setPaymentMode] =
    useState("Cash");

  const [paymentStatus, setPaymentStatus] =
    useState("Paid");

  // LOAD DATA

  useEffect(() => {

    const savedTests =
  loadLabData("tests");

    setTests(savedTests);

    const savedDoctors =
  loadLabData("doctors");

    setDoctors(savedDoctors);

    const savedAgents =
  loadLabData("agents");

    setAgents(savedAgents);

  }, []);

  // ADD TEST

  const addTest = () => {

    if (!selectedTest) {

      return;

    }

    const testObject =

      tests.find(

        (test) =>

          test.testName ===
          selectedTest

      );

    if (!testObject) {

      return;

    }

    const alreadyExists =

      selectedTests.find(

        (test) =>

          test.testName ===
          selectedTest

      );

    if (alreadyExists) {

      return;

    }

    setSelectedTests([

      ...selectedTests,

      testObject,

    ]);

  };

  // REMOVE TEST

  const removeTest = (index) => {

    const updated =

      selectedTests.filter(

        (_, i) =>
          i !== index

      );

    setSelectedTests(updated);

  };

  // CALCULATIONS

  const subtotal =

    selectedTests.reduce(

      (total, test) =>

        total +
        Number(test.price || 0),

      0

    );

  const gstAmount =

    selectedTests.reduce(

      (total, test) =>

        total +

        (
          Number(test.price || 0) *
          Number(test.gst || 18)
        ) / 100,

      0

    );

  const grandTotal =

    subtotal + gstAmount;

  // SAVE BILL

  const saveBill = () => {

    const billData = {

      patientName,
      mobile,
      age,
      gender,
      address,

      billNumber,
      patientId,

      selectedTests,

      doctor,
      agent,

      paymentMode,
      paymentStatus,

      subtotal,
      gstAmount,
      grandTotal,

      createdAt:
        new Date(),

    };

    const existingBills =
  loadLabData("bills");

const updatedBills = [

  ...existingBills,

  billData,

];

saveLabData(
  "bills",
  updatedBills
);
    alert(
      "Bill Saved Successfully ✅"
    );

  };

  // WHATSAPP

  const sendWhatsApp = () => {

    const message =

      `Hello ${patientName},

Your pathology bill has been generated.

Bill Number: ${billNumber}

Grand Total: ₹${grandTotal}

Thank You
Aryan Labs`;

    const url =

      `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;

    window.open(url);

  };

  // PRINT

  const printBill = () => {

    window.print();

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold text-blue-600">

            New Bill

          </h1>

          <p className="text-gray-500 mt-3 text-lg">

            Create pathology bill

          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={saveBill}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
          >

            Save Bill

          </button>

          <button
            onClick={sendWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-bold"
          >

            WhatsApp

          </button>

          <button
            onClick={printBill}
            className="bg-gray-800 hover:bg-black text-white px-8 py-4 rounded-2xl font-bold"
          >

            Print

          </button>

        </div>

      </div>

      {/* MAIN CARD */}

      <div className="bg-white rounded-3xl shadow p-8">

        {/* BILL INFO TOP */}

        <div className="grid grid-cols-3 gap-6 mb-10">

          <div>

            <label className="font-bold block mb-2">

              Bill Number

            </label>

            <input
              type="text"
              value={billNumber}
              disabled
              className="w-full border p-4 rounded-2xl bg-gray-100"
            />

          </div>

          <div>

            <label className="font-bold block mb-2">

              Patient ID

            </label>

            <input
              type="text"
              value={patientId}
              disabled
              className="w-full border p-4 rounded-2xl bg-gray-100"
            />

          </div>

          <div>

            <label className="font-bold block mb-2">

              Date

            </label>

            <input
              type="date"
              className="w-full border p-4 rounded-2xl"
            />

          </div>

        </div>

        {/* PATIENT DETAILS */}

        <h2 className="text-3xl font-bold mb-8">

          Patient Details

        </h2>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) =>
              setPatientName(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) =>
              setMobile(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) =>
              setAge(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <select
            value={gender}
            onChange={(e) =>
              setGender(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          >

            <option>

              Male

            </option>

            <option>

              Female

            </option>

          </select>

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl col-span-2"
            rows="4"
          ></textarea>

        </div>

        {/* DOCTOR & AGENT */}

        <div className="grid grid-cols-2 gap-6 mt-10">

          <select
            value={doctor}
            onChange={(e) =>
              setDoctor(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          >

            <option value="">

              Select Doctor

            </option>

            {doctors.map((doctor) => (

              <option
                key={doctor.id}
              >

                {doctor.name}

              </option>

            ))}

          </select>

          <select
            value={agent}
            onChange={(e) =>
              setAgent(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          >

            <option value="">

              Select Agent

            </option>

            {agents.map((agent) => (

              <option
                key={agent.id}
              >

                {agent.name}

              </option>

            ))}

          </select>

        </div>

        {/* TEST SELECTION */}

        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">

            Select Test

          </h2>

          <div className="flex gap-4">

            <select
              value={selectedTest}
              onChange={(e) =>
                setSelectedTest(
                  e.target.value
                )
              }
              className="flex-1 border p-4 rounded-2xl"
            >

              <option value="">

                Select Test

              </option>

              {tests.map((test) => (

                <option
                  key={test.id}
                >

                  {test.testName}

                </option>

              ))}

            </select>

            <button
              onClick={addTest}
              className="bg-green-600 text-white px-8 rounded-2xl font-bold"
            >

              Add Test

            </button>

          </div>

        </div>

        {/* SELECTED TESTS */}

        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">

            Selected Tests

          </h2>

          {selectedTests.length === 0 ? (

            <p className="text-gray-500">

              No tests selected

            </p>

          ) : (

            <table className="w-full border rounded-2xl overflow-hidden">

              <thead>

                <tr className="bg-gray-100">

                  <th className="p-4 text-left">

                    Test

                  </th>

                  <th className="p-4 text-left">

                    Price

                  </th>

                  <th className="p-4 text-left">

                    GST

                  </th>

                  <th className="p-4 text-left">

                    Total

                  </th>

                  <th className="p-4 text-left">

                    Action

                  </th>

                </tr>

              </thead>

              <tbody>

                {selectedTests.map(

                  (test, index) => (

                    <tr
                      key={index}
                      className="border-t"
                    >

                      <td className="p-4">

                        {test.testName}

                      </td>

                      <td className="p-4">

                        ₹{test.price}

                      </td>

                      <td className="p-4">

                        {test.gst || 18}%

                      </td>

                      <td className="p-4">

                        ₹

                        {(
                          Number(test.price || 0) +

                          (
                            Number(test.price || 0) *
                            Number(test.gst || 18)
                          ) / 100

                        ).toFixed(2)}

                      </td>

                      <td className="p-4">

                        <button
                          onClick={() =>
                            removeTest(
                              index
                            )
                          }
                          className="bg-red-500 text-white px-4 py-2 rounded-xl"
                        >

                          Remove

                        </button>

                      </td>

                    </tr>

                  )

                )}

              </tbody>

            </table>

          )}

        </div>

        {/* PAYMENT */}

        <div className="grid grid-cols-2 gap-6 mt-10">

          <select
            value={paymentMode}
            onChange={(e) =>
              setPaymentMode(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          >

            <option>

              Cash

            </option>

            <option>

              UPI

            </option>

            <option>

              Card

            </option>

          </select>

          <select
            value={paymentStatus}
            onChange={(e) =>
              setPaymentStatus(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          >

            <option>

              Paid

            </option>

            <option>

              Pending

            </option>

          </select>

        </div>

        {/* BILL SUMMARY */}

        <div className="bg-gray-50 rounded-3xl p-8 mt-10">

          <h2 className="text-3xl font-bold mb-8">

            Bill Summary

          </h2>

          <div className="space-y-4 text-xl">

            <div className="flex justify-between">

              <span>

                Subtotal

              </span>

              <span>

                ₹{subtotal.toFixed(2)}

              </span>

            </div>

            <div className="flex justify-between">

              <span>

                GST

              </span>

              <span>

                ₹{gstAmount.toFixed(2)}

              </span>

            </div>

            <div className="flex justify-between font-bold text-3xl text-blue-600 pt-6 border-t">

              <span>

                Grand Total

              </span>

              <span>

                ₹{grandTotal.toFixed(2)}

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}