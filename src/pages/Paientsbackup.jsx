import { useState } from "react";
const initialPatients = [
  {
    id: "P001",
    name: "Rahul Sharma",
    age: 24,
    test: "CBC",
    status: "Completed",
  },
  {
    id: "P002",
    name: "Aman Verma",
    age: 31,
    test: "Thyroid",
    status: "Pending",
  },
  {
    id: "P003",
    name: "Priya Singh",
    age: 27,
    test: "Sugar Test",
    status: "Completed",
  },
];

export default function Patients() {
    const [patients, setPatients] = useState(initialPatients);

const [showForm, setShowForm] = useState(false);

const [newPatient, setNewPatient] = useState({
  id: "",
  name: "",
  age: "",
  test: "",
  status: "Pending",
});
  return (
    <div className="p-8">

      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold">
            Patients
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all patient records
          </p>
        </div>

        <button
  onClick={() => setShowForm(true)}
  className="bg-blue-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-blue-700"
>
  + Add Patient
</button>

      </div>

      {showForm && (

  <div className="bg-white border rounded-2xl p-6 mb-6">

    <h2 className="text-2xl font-bold mb-6">
      Add Patient
    </h2>

    <div className="grid grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Patient ID"
        className="border p-3 rounded-xl"
        onChange={(e) =>
          setNewPatient({
            ...newPatient,
            id: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Patient Name"
        className="border p-3 rounded-xl"
        onChange={(e) =>
          setNewPatient({
            ...newPatient,
            name: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Age"
        className="border p-3 rounded-xl"
        onChange={(e) =>
          setNewPatient({
            ...newPatient,
            age: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Test Name"
        className="border p-3 rounded-xl"
        onChange={(e) =>
          setNewPatient({
            ...newPatient,
            test: e.target.value,
          })
        }
      />

    </div>

    <button
      className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-xl"
      onClick={() => {
        setPatients([...patients, newPatient]);

        setShowForm(false);

        setNewPatient({
          id: "",
          name: "",
          age: "",
          test: "",
          status: "Pending",
        });
      }}
    >
      Save Patient
    </button>

  </div>

)}

      <div className="bg-white border rounded-2xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Patient ID
              </th>

              <th className="text-left p-4">
                Name
              </th>

              <th className="text-left p-4">
                Age
              </th>

              <th className="text-left p-4">
                Test
              </th>

              <th className="text-left p-4">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {patients.map((patient, index) => (
              <tr
                key={index}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4 font-medium">
                  {patient.id}
                </td>

                <td className="p-4">
                  {patient.name}
                </td>

                <td className="p-4">
                  {patient.age}
                </td>

                <td className="p-4">
                  {patient.test}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      patient.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {patient.status}
                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}