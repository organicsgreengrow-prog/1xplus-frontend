import {
  useEffect,
  useState,
} from "react";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

export default function Doctors() {

  const [doctors, setDoctors] =
    useState([]);

  const [doctorData, setDoctorData] =
    useState({

      name: "",
      mobile: "",
      email: "",
      qualification: "",
      specialization: "",
      address: "",
      commission: "",
      notes: "",

    });

  // LOAD DOCTORS

  useEffect(() => {

    const savedDoctors =
      loadLabData("doctors");

    setDoctors(savedDoctors);

  }, []);

  // SAVE DOCTOR

  const saveDoctor = () => {

    if (
      !doctorData.name
    ) {

      alert(
        "Enter doctor name"
      );

      return;

    }

    const newDoctor = {

      id: Date.now(),

      ...doctorData,

      createdAt:
        new Date(),

    };

    const updatedDoctors = [

      ...doctors,

      newDoctor,

    ];

    setDoctors(updatedDoctors);

    // SAVE LAB-WISE

    saveLabData(
      "doctors",
      updatedDoctors
    );

    // RESET FORM

    setDoctorData({

      name: "",
      mobile: "",
      email: "",
      qualification: "",
      specialization: "",
      address: "",
      commission: "",
      notes: "",

    });

    alert(
      "Doctor Added Successfully ✅"
    );

  };

  // DELETE DOCTOR

  const deleteDoctor = (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this doctor?"
      );

    if (!confirmDelete)
      return;

    const updatedDoctors =

      doctors.filter(

        (doctor) =>

          doctor.id !== id

      );

    setDoctors(updatedDoctors);

    saveLabData(
      "doctors",
      updatedDoctors
    );

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Doctors Management

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage referring doctors

        </p>

      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            Add Doctor

          </h2>

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-2xl font-bold">

            {doctors.length} Doctors

          </span>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Doctor Name"
            value={doctorData.name}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                name:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Mobile Number"
            value={doctorData.mobile}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                mobile:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={doctorData.email}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                email:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Qualification"
            value={doctorData.qualification}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                qualification:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Specialization"
            value={doctorData.specialization}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                specialization:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Commission %"
            value={doctorData.commission}
            onChange={(e) =>
              setDoctorData({

                ...doctorData,

                commission:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

        </div>

        <textarea
          placeholder="Address"
          value={doctorData.address}
          onChange={(e) =>
            setDoctorData({

              ...doctorData,

              address:
                e.target.value,

            })
          }
          className="border p-4 rounded-2xl w-full mt-6"
          rows="3"
        ></textarea>

        <textarea
          placeholder="Notes"
          value={doctorData.notes}
          onChange={(e) =>
            setDoctorData({

              ...doctorData,

              notes:
                e.target.value,

            })
          }
          className="border p-4 rounded-2xl w-full mt-6"
          rows="3"
        ></textarea>

        <button
          onClick={saveDoctor}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Save Doctor

        </button>

      </div>

      {/* DOCTORS LIST */}

      <div className="bg-white rounded-3xl shadow p-8">

        <h2 className="text-3xl font-bold mb-8">

          All Doctors

        </h2>

        {doctors.length === 0 ? (

          <p className="text-gray-500">

            No doctors added yet

          </p>

        ) : (

          <div className="space-y-6">

            {doctors
              .slice()
              .reverse()
              .map((doctor) => (

                <div
                  key={doctor.id}
                  className="border rounded-2xl p-6"
                >

                  <div className="flex justify-between items-start">

                    <div>

                      <h3 className="text-2xl font-bold">

                        {doctor.name}

                      </h3>

                      <p className="text-gray-500 mt-2">

                        {doctor.specialization}

                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-blue-600 font-bold text-2xl">

                        {doctor.commission}%

                      </p>

                      <p className="text-gray-500">

                        Commission

                      </p>

                    </div>

                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-8">

                    <p>

                      <span className="font-bold">

                        Mobile:

                      </span>

                      {" "}
                      {doctor.mobile}

                    </p>

                    <p>

                      <span className="font-bold">

                        Email:

                      </span>

                      {" "}
                      {doctor.email}

                    </p>

                    <p>

                      <span className="font-bold">

                        Qualification:

                      </span>

                      {" "}
                      {doctor.qualification}

                    </p>

                    <p>

                      <span className="font-bold">

                        Address:

                      </span>

                      {" "}
                      {doctor.address}

                    </p>

                  </div>

                  {doctor.notes && (

                    <div className="mt-6">

                      <p className="font-bold">

                        Notes:

                      </p>

                      <p className="text-gray-600 mt-2">

                        {doctor.notes}

                      </p>

                    </div>

                  )}

                  <div className="mt-8">

                    <button
                      onClick={() =>
                        deleteDoctor(
                          doctor.id
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
                    >

                      Delete Doctor

                    </button>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>

    </div>

  );

}