import {
  useState,
} from "react";

import {
  masterTemplates,
} from "../data/masterTemplates";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

export default function CreateReport() {

  const [patientId, setPatientId] =
    useState("");

  const [billData, setBillData] =
    useState(null);

  const [results, setResults] =
    useState({});

  const [
    selectedTests,
    setSelectedTests,
  ] = useState([]);

  // LOAD PATIENT

  const loadPatient = () => {

    const savedBills =
      loadLabData("bills");

    const foundBill =
      savedBills.find(

        (bill) =>

          bill.patientId ===
          patientId

      );

    if (!foundBill) {

      alert(
        "Patient not found"
      );

      return;

    }

    setBillData(foundBill);

  };

  // UPDATE RESULT

  const updateResult = (
    key,
    value
  ) => {

    setResults({

      ...results,

      [key]: value,

    });

  };

  // SAVE REPORT

  const saveReport = () => {

    if (!billData) {

      alert(
        "Load patient first"
      );

      return;

    }

    const reportData = {

      patientId,

      billNumber:
        billData.billNumber,

      patientData: {

        firstName:
          billData.patientName,

        lastName: "",

        mobile:
          billData.mobile,

        age:
          billData.age,

        gender:
          billData.gender,

      },

      tests:

        selectedTests.map(
          (testName) => ({

            id: testName,

            testName,

          })
        ),

      results,

      createdAt:
        new Date(),

      status:
        "Completed",

    };

    // LOAD EXISTING REPORTS

    const existingReports =
      loadLabData("reports");

    // ADD NEW REPORT

    const updatedReports = [

      ...existingReports,

      reportData,

    ];

    // SAVE LAB-WISE

    saveLabData(
      "reports",
      updatedReports
    );

    alert(
      "Report Saved Successfully ✅"
    );

    // RESET

    setResults({});

    setSelectedTests([]);

  };

  // ADD TEST

  const addTestToReport = (
    testName
  ) => {

    if (

      selectedTests.includes(
        testName
      )

    ) {

      return;

    }

    setSelectedTests([

      ...selectedTests,

      testName,

    ]);

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold text-blue-600">

            Create Report

          </h1>

          <p className="text-gray-500 mt-3 text-lg">

            Generate pathology reports

          </p>

        </div>

        <button
          onClick={saveReport}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Save Report

        </button>

      </div>

      {/* LOAD PATIENT */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <h2 className="text-3xl font-bold mb-8">

          Load Patient

        </h2>

        <div className="flex gap-6">

          <input
            type="text"
            placeholder="Enter Patient ID"
            value={patientId}
            onChange={(e) =>
              setPatientId(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl flex-1"
          />

          <button
            onClick={loadPatient}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-2xl"
          >

            Load

          </button>

        </div>

      </div>

      {/* PATIENT DETAILS */}

      {billData && (

        <>

          <div className="bg-white rounded-3xl shadow p-8 mb-10">

            <h2 className="text-3xl font-bold mb-8">

              Patient Details

            </h2>

            <div className="grid grid-cols-2 gap-6">

              <div>

                <p className="font-bold">

                  Patient Name

                </p>

                <p className="text-gray-600 mt-2">

                  {billData.patientName}

                </p>

              </div>

              <div>

                <p className="font-bold">

                  Mobile

                </p>

                <p className="text-gray-600 mt-2">

                  {billData.mobile}

                </p>

              </div>

              <div>

                <p className="font-bold">

                  Age

                </p>

                <p className="text-gray-600 mt-2">

                  {billData.age}

                </p>

              </div>

              <div>

                <p className="font-bold">

                  Gender

                </p>

                <p className="text-gray-600 mt-2">

                  {billData.gender}

                </p>

              </div>

            </div>

          </div>

          {/* RESULTS */}

          <div className="bg-white rounded-3xl shadow p-8">

            <div className="mb-8">

              <h2 className="text-3xl font-bold mb-6">

                Select Tests

              </h2>

              <div className="flex flex-wrap gap-4">

                {Object.keys(
                  masterTemplates
                ).map((testName) => (

                  <button
                    key={testName}
                    onClick={() =>
                      addTestToReport(
                        testName
                      )
                    }
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl"
                  >

                    {testName}

                  </button>

                ))}

              </div>

            </div>

            <h2 className="text-3xl font-bold mb-8">

              Enter Results

            </h2>

            <div className="space-y-8">

              {selectedTests.map(
                (testName) => (

                  <div
                    key={testName}
                    className="border rounded-3xl p-6"
                  >

                    <h3 className="text-3xl font-bold mb-8 text-blue-600">

                      {testName}

                    </h3>

                    <div className="overflow-x-auto">

                      <table className="w-full">

                        <thead>

                          <tr className="border-b">

                            <th className="text-left p-4">

                              Parameter

                            </th>

                            <th className="text-left p-4">

                              Result

                            </th>

                            <th className="text-left p-4">

                              Unit

                            </th>

                            <th className="text-left p-4">

                              Reference Range

                            </th>

                          </tr>

                        </thead>

                        <tbody>

                          {masterTemplates[
                            testName
                          ].map(

                            (
                              parameter,
                              index
                            ) => (

                              <tr
                                key={index}
                                className="border-b"
                              >

                                <td className="p-4 font-medium">

                                  {
                                    parameter.parameterName
                                  }

                                </td>

                                <td className="p-4">

                                  <input
                                    type="text"
                                    placeholder="Enter Result"
                                    value={
                                      results[
                                        `${testName}_${parameter.parameterName}`
                                      ] || ""
                                    }
                                    onChange={(e) =>

                                      updateResult(

                                        `${testName}_${parameter.parameterName}`,

                                        e.target.value

                                      )

                                    }
                                    className="border p-3 rounded-xl w-full"
                                  />

                                </td>

                                <td className="p-4 text-gray-600">

                                  {
                                    parameter.unit
                                  }

                                </td>

                                <td className="p-4 text-gray-600">

                                  {
                                    parameter.range
                                  }

                                </td>

                              </tr>

                            )

                          )}

                        </tbody>

                      </table>

                    </div>

                  </div>

                )

              )}

            </div>

          </div>

        </>

      )}

    </div>

  );

}