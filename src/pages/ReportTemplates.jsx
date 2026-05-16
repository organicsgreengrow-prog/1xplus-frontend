import { useState, useEffect } from "react";

export default function ReportTemplates() {

  const [tests, setTests] = useState([]);

  const [selectedTest, setSelectedTest] =
    useState("");

  const [parameters, setParameters] =
    useState([]);

  const [parameter, setParameter] =
    useState("");

  const [range, setRange] =
    useState("");

  useEffect(() => {

    const savedTests =
      JSON.parse(localStorage.getItem("tests")) || [];

    setTests(savedTests);

  }, []);

  const addParameter = () => {

    if (!parameter || !range) return;

    setParameters([
      ...parameters,
      {
        parameter,
        range,
      },
    ]);

    setParameter("");
    setRange("");

  };

  const saveTemplate = () => {

    if (!selectedTest) {
      alert("Select Test");
      return;
    }

    const templates =
      JSON.parse(
        localStorage.getItem("reportTemplates")
      ) || {};

    templates[selectedTest] = parameters;

    localStorage.setItem(
      "reportTemplates",
      JSON.stringify(templates)
    );

    alert("Template Saved ✅");

    setParameters([]);

  };

  return (

    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-4xl font-bold">
            Report Templates
          </h1>

          <p className="text-gray-500 mt-2">
            Create dynamic pathology formats
          </p>

        </div>

      </div>

      {/* Select Test */}

      <div className="bg-white border rounded-2xl p-6">

        <label className="block mb-3 font-medium">
          Select Test
        </label>

        <select
          value={selectedTest}
          onChange={(e) =>
            setSelectedTest(e.target.value)
          }
          className="w-full border p-3 rounded-xl"
        >

          <option value="">
            Select Test
          </option>

          {tests.map((test, index) => (

            <option
              key={index}
              value={test.name}
            >
              {test.name}
            </option>

          ))}

        </select>

      </div>

      {/* Add Parameter */}

      <div className="bg-white border rounded-2xl p-6 mt-6">

        <h2 className="text-2xl font-bold mb-6">
          Add Parameters
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Parameter Name"
            value={parameter}
            onChange={(e) =>
              setParameter(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Normal Range"
            value={range}
            onChange={(e) =>
              setRange(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

        </div>

        <button
          onClick={addParameter}
          className="mt-4 bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Add Parameter
        </button>

      </div>

      {/* Preview */}

      <div className="bg-white border rounded-2xl p-6 mt-6">

        <h2 className="text-2xl font-bold mb-6">
          Template Preview
        </h2>

        <table className="w-full border">

          <thead className="bg-gray-100">

            <tr>

              <th className="border p-4 text-left">
                Parameter
              </th>

              <th className="border p-4 text-left">
                Normal Range
              </th>

            </tr>

          </thead>

          <tbody>

            {parameters.map((item, index) => (

              <tr key={index}>

                <td className="border p-4">
                  {item.parameter}
                </td>

                <td className="border p-4">
                  {item.range}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <button
          onClick={saveTemplate}
          className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"
        >
          Save Template
        </button>

      </div>

    </div>

  );

}