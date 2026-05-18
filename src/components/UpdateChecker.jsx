import {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import API_URL from "../config/api";

import {
  CURRENT_VERSION,
} from "../config/version";

export default function UpdateChecker() {

  const [update, setUpdate] =
    useState(null);

  useEffect(() => {

    checkForUpdates();

  }, []);

  const checkForUpdates =
    async () => {

      try {

        const res =
          await axios.get(

           `${API_URL}/api/patients/add`
          );

        const latest =
          res.data;

        if (
          latest &&
          latest.version !==
            CURRENT_VERSION
        ) {

          setUpdate(latest);

        }

      } catch (error) {

        console.log(error);

      }

    };

  // NO UPDATE

  if (!update) return null;

  return (

    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5">

      <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl">

        <h1 className="text-4xl font-black text-blue-600 mb-4">

          New Software Update 🚀

        </h1>

        <p className="text-xl font-semibold mb-3">

          Version {update.version}

        </p>

        <h2 className="text-2xl font-bold mb-4">

          {update.title}

        </h2>

        <p className="text-gray-600 mb-6">

          {update.description}

        </p>

        {update.mandatory && (

          <div className="bg-red-100 text-red-700 p-4 rounded-2xl mb-6 font-bold">

            This is a mandatory update.

          </div>

        )}

        <a
          href={update.downloadUrl}
          target="_blank"
          rel="noreferrer"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-4 rounded-2xl font-bold text-lg"
        >

          Download Update

        </a>

      </div>

    </div>

  );

}