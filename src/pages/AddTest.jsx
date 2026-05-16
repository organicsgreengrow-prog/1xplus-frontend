import {
  useEffect,
  useState,
} from "react";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

export default function AddTest() {

  const [testName, setTestName] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [gst, setGst] =
    useState("");

  const [tests, setTests] =
    useState([]);

  // LOAD TESTS

  useEffect(() => {

    const savedTests =
      loadLabData("tests");

    setTests(savedTests);

  }, []);

  // SAVE TEST

  const saveTest = () => {

    if (
      !testName ||
      !department ||
      !price
    ) {

      alert(
        "Fill all required fields"
      );

      return;

    }

    const testData = {

      id:
        Date.now(),

      testName,

      department,

      price:
        Number(price),

      gst:
        Number(gst || 0),

      createdAt:
        new Date(),

    };

    const updatedTests = [

      ...tests,

      testData,

    ];

    setTests(updatedTests);

    // SAVE LAB-WISE

    saveLabData(
      "tests",
      updatedTests
    );

    alert(
      "Test Added Successfully ✅"
    );

    // RESET

    setTestName("");
    setDepartment("");
    setPrice("");
    setGst("");

  };

  // DELETE TEST

  const deleteTest = (id) => {

    const updatedTests =

      tests.filter(

        (test) =>

          test.id !== id

      );

    setTests(updatedTests);

    // SAVE AGAIN

    saveLabData(
      "tests",
      updatedTests
    );

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Add Tests

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage pathology tests

        </p>

      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <h2 className="text-3xl font-bold mb-8">

          Create New Test

        </h2>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Test Name"
            value={testName}
            onChange={(e) =>
              setTestName(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) =>
              setDepartment(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="GST %"
            value={gst}
            onChange={(e) =>
              setGst(
                e.target.value
              )
            }
            className="border p-4 rounded-2xl"
          />

        </div>

        <button
          onClick={saveTest}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-lg font-bold"
        >

          Save Test

        </button>

      </div>

      {/* TEST TABLE */}

      <div className="bg-white rounded-3xl shadow p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            All Tests

          </h2>

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-2xl font-bold">

            {tests.length} Tests

          </span>

        </div>

        {tests.length === 0 ? (

          <p className="text-gray-500">

            No tests added yet

          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b bg-gray-50">

                  <th className="text-left p-4">

                    Test Name

                  </th>

                  <th className="text-left p-4">

                    Department

                  </th>

                  <th className="text-left p-4">

                    Price

                  </th>

                  <th className="text-left p-4">

                    GST

                  </th>

                  <th className="text-left p-4">

                    Action

                  </th>

                </tr>

              </thead>

              <tbody>

                {tests.map((test) => (

                  <tr
                    key={test.id}
                    className="border-b"
                  >

                    <td className="p-4 font-bold">

                      {test.testName}

                    </td>

                    <td className="p-4">

                      {test.department}

                    </td>

                    <td className="p-4 text-green-600 font-bold">

                      ₹{test.price}

                    </td>

                    <td className="p-4">

                      {test.gst}%

                    </td>

                    <td className="p-4">

                      <button
                        onClick={() =>
                          deleteTest(
                            test.id
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                      >

                        Delete

                      </button>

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