import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import reportTemplates from "../data/reportTemplates";

export default function EditReport() {

  const { index } = useParams();

  const navigate = useNavigate();

  const reports =
    JSON.parse(localStorage.getItem("reports")) || [];

  const report = reports[index];

  const [results, setResults] =
    useState(report?.results || {});

  if (!report) {

    return (
      <div className="p-6">

        <h1 className="text-3xl font-bold">
          Report Not Found
        </h1>

      </div>
    );

  }

  const updateReport = () => {

    reports[index].results = results;

    localStorage.setItem(
      "reports",
      JSON.stringify(reports)
    );

    alert("Report Updated Successfully ✅");

    navigate("/reports");

  };

  return (

    <div className="p-6">

      <h1 className="text-4xl font-bold mb-6">
        Edit Report
      </h1>

      <div className="bg-white border rounded-2xl p-6">

        {report.tests.map((test, index) => {

          const template =
            reportTemplates[test.name];

          if (!template) return null;

          return (

            <div
              key={index}
              className="mb-10"
            >

              <h2 className="text-2xl font-bold text-blue-600 mb-6">
                {test.name}
              </h2>

              <div className="space-y-4">

                {template.map((item, idx) => (

                  <div
                    key={idx}
                    className="grid grid-cols-3 gap-4 items-center"
                  >

                    <div className="font-medium">
                      {item.parameter}
                    </div>

                    <input
                      type="text"
                      value={
                        results[
                          `${test.name}-${item.parameter}`
                        ] || ""
                      }
                      onChange={(e) =>
                        setResults({
                          ...results,
                          [`${test.name}-${item.parameter}`]:
                            e.target.value,
                        })
                      }
                      className="border p-3 rounded-xl"
                    />

                    <div className="text-gray-500">
                      {item.range}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          );

        })}

        <button
          onClick={updateReport}
          className="bg-green-600 text-white px-6 py-3 rounded-xl"
        >
          Update Report
        </button>

      </div>

    </div>

  );
}