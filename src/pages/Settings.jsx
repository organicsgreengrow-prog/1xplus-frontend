import {
  useEffect,
  useState,
} from "react";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

import API_URL from "../config/api";

export default function Settings() {

  const [isSaved, setIsSaved] =
    useState(false);

  const [settings, setSettings] =
    useState({

      labName: "",
      gstNumber: "",
      phone: "",
      email: "",
      address: "",
      doctorName: "",
      footerText: "",

      logo: "",
      letterhead: "",
      signature: "",

    });

  // LOAD SETTINGS

  useEffect(() => {

    const savedSettings =
      loadLabData(
        "labSettings"
      );

    // CHECK IF SETTINGS EXIST

    if (

      savedSettings &&
      Object.keys(
        savedSettings
      ).length > 0

    ) {

      setSettings(
        savedSettings
      );

      setIsSaved(true);

    }

  }, []);

  // UPDATE FIELD

  const updateField = (
    field,
    value
  ) => {

    setSettings({

      ...settings,

      [field]: value,

    });

  };

  // IMAGE UPLOAD

  const handleImageUpload = (
    e,
    field
  ) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {

      setSettings((prev) => ({

        ...prev,

        [field]:
          reader.result,

      }));

      setIsSaved(false);

    };

    reader.readAsDataURL(
      file
    );

  };

  // SAVE SETTINGS

  const saveSettings = () => {

    saveLabData(
      "labSettings",
      settings
    );

    alert(
      "Lab Settings Saved Successfully ✅"
    );

    setIsSaved(true);

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Lab Settings

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage lab profile and printing settings

        </p>

      </div>

      {/* SETTINGS CARD */}

      <div className="bg-white rounded-3xl shadow p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            Lab Information

          </h2>

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-2xl font-bold">

            1XPLUS

          </span>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Lab Name"
            value={settings.labName}
            onChange={(e) => {

              updateField(
                "labName",
                e.target.value
              );

              setIsSaved(false);

            }}
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="GST Number"
            value={settings.gstNumber}
            onChange={(e) => {

              updateField(
                "gstNumber",
                e.target.value
              );

              setIsSaved(false);

            }}
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={settings.phone}
            onChange={(e) => {

              updateField(
                "phone",
                e.target.value
              );

              setIsSaved(false);

            }}
            className="border p-4 rounded-2xl"
          />

          <input
            type="email"
            placeholder="Email"
            value={settings.email}
            onChange={(e) => {

              updateField(
                "email",
                e.target.value
              );

              setIsSaved(false);

            }}
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Doctor Name"
            value={settings.doctorName}
            onChange={(e) => {

              updateField(
                "doctorName",
                e.target.value
              );

              setIsSaved(false);

            }}
            className="border p-4 rounded-2xl"
          />

          <textarea
            placeholder="Lab Address"
            value={settings.address}
            onChange={(e) => {

              updateField(
                "address",
                e.target.value
              );

              setIsSaved(false);

            }}
            rows="4"
            className="border p-4 rounded-2xl"
          />

        </div>

        {/* FOOTER */}

        <div className="mt-8">

          <textarea
            placeholder="Report Footer Text"
            value={settings.footerText}
            onChange={(e) => {

              updateField(
                "footerText",
                e.target.value
              );

              setIsSaved(false);

            }}
            rows="4"
            className="w-full border p-4 rounded-2xl"
          />

        </div>

        {/* LOGO */}

        <div className="mt-10">

          <label className="font-bold block mb-3">

            Upload Lab Logo

          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleImageUpload(
                e,
                "logo"
              )
            }
          />

          {settings.logo && (

            <img
              src={settings.logo}
              alt="Logo"
              className="w-40 mt-6 rounded-xl border"
            />

          )}

        </div>

        {/* LETTERHEAD */}

        <div className="mt-10">

          <label className="font-bold block mb-3">

            Upload Letterhead

          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleImageUpload(
                e,
                "letterhead"
              )
            }
          />

          {settings.letterhead && (

            <img
              src={settings.letterhead}
              alt="Letterhead"
              className="w-full mt-6 rounded-xl border"
            />

          )}

        </div>

        {/* SIGNATURE */}

        <div className="mt-10">

          <label className="font-bold block mb-3">

            Upload Doctor Signature

          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleImageUpload(
                e,
                "signature"
              )
            }
          />

          {settings.signature && (

            <img
              src={settings.signature}
              alt="Signature"
              className="w-60 mt-6 border rounded-xl"
            />

          )}

        </div>

        {/* BUTTONS */}

        <div className="mt-10 flex gap-4">

          {isSaved ? (

            <button
              onClick={() =>
                setIsSaved(false)
              }
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-4 rounded-2xl font-bold"
            >

              Edit Settings

            </button>

          ) : (

            <button
              onClick={saveSettings}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold"
            >

              Save Lab Settings

            </button>

          )}

        </div>

      </div>

    </div>

  );

}