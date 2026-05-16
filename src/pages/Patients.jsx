import {
  useEffect,
  useState,
} from "react";

export default function Patients() {

  const [patients, setPatients] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    const savedBills =
      JSON.parse(
        localStorage.getItem(
          "bills"
        )
      ) || [];

    const formattedPatients =

      savedBills.map((bill) => ({

        patientId:
          bill.patientId,

        billNumber:
          bill.billNumber,

        patientData:
          bill.patientData,

        tests:
          bill.tests,

        grandTotal:
          bill.grandTotal,

        createdAt:
          bill.createdAt,

      }));

    setPatients(
      formattedPatients
    );

  }, []);

  // FILTER

  const filteredPatients =

    patients.filter((patient) => {

      const fullName =

        `${patient.patientData?.firstName || ""}
        ${patient.patientData?.lastName || ""}`

          .toLowerCase();

      return (

        fullName.includes(
          search.toLowerCase()
        ) ||

        patient.patientId
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        patient.patientData?.mobile
          ?.includes(search)

      );

    });

  return (

    <div className="p-8">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Patients

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage all patients

        </p>

      </div>

      {/* SEARCH */}

      <div className="bg-white rounded-3xl shadow p-6 mb-10">

        <input
          type="text"
          placeholder="Search patient by name, ID or mobile"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border p-4 rounded-2xl w-full"
        />

      </div>

      {/* PATIENT LIST */}

      <div className="space-y-6">

        {filteredPatients.length === 0 ? (

          <div className="bg-white rounded-3xl shadow p-8">

            <p className="text-gray-500 text-lg">

              No patients found

            </p>

          </div>

        ) : (

          filteredPatients.map((patient, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow p-8"
            >

              {/* TOP */}

              <div className="flex justify-between items-center mb-6">

                <div>

                  <h2 className="text-3xl font-bold">

                    {patient.patientData?.firstName}
                    {" "}
                    {patient.patientData?.lastName}

                  </h2>

                  <p className="text-gray-500 mt-2">

                    Patient ID:
                    {" "}
                    {patient.patientId}

                  </p>

                </div>

                <div className="text-right">

                  <p className="text-blue-600 text-3xl font-bold">

                    ₹{patient.grandTotal}

                  </p>

                  <p className="text-gray-500">

                    Bill Amount

                  </p>

                </div>

              </div>

              {/* DETAILS */}

              <div className="grid grid-cols-2 gap-6">

                <div>

                  <p className="font-bold">

                    Mobile

                  </p>

                  <p className="text-gray-600 mt-2">

                    {patient.patientData?.mobile}

                  </p>

                </div>

                <div>

                  <p className="font-bold">

                    Aadhaar

                  </p>

                  <p className="text-gray-600 mt-2">

                    {patient.patientData?.aadhaar}

                  </p>

                </div>

                <div>

                  <p className="font-bold">

                    Age

                  </p>

                  <p className="text-gray-600 mt-2">

                    {patient.patientData?.age}

                  </p>

                </div>

                <div>

                  <p className="font-bold">

                    Gender

                  </p>

                  <p className="text-gray-600 mt-2">

                    {patient.patientData?.gender}

                  </p>

                </div>

                <div>

                  <p className="font-bold">

                    Bill Number

                  </p>

                  <p className="text-gray-600 mt-2">

                    {patient.billNumber}

                  </p>

                </div>

                <div>

                  <p className="font-bold">

                    Date

                  </p>

                  <p className="text-gray-600 mt-2">

                    {new Date(
                      patient.createdAt
                    ).toLocaleDateString()}

                  </p>

                </div>

              </div>

              {/* TESTS */}

              <div className="mt-8">

                <h3 className="text-2xl font-bold mb-4">

                  Tests

                </h3>

                <div className="flex flex-wrap gap-4">

                  {patient.tests?.map((test) => (

                    <div
                      key={test.id}
                      className="bg-blue-50 text-blue-700 px-4 py-2 rounded-2xl"
                    >

                      {test.testName}

                    </div>

                  ))}

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

}