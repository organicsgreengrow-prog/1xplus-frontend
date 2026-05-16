import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";

const SettingsContext =
  createContext();

export const SettingsProvider =
  ({ children }) => {

    const [settings, setSettings] =
      useState(null);

    const fetchSettings =
      async () => {

        try {

          const res = await axios.get(
            "http://localhost:5000/api/settings/get"
          );

          setSettings(res.data);

        } catch (error) {

          console.log(error);

        }

      };

    useEffect(() => {

      fetchSettings();

    }, []);

    return (

      <SettingsContext.Provider
        value={{
          settings,
          fetchSettings,
        }}
      >

        {children}

      </SettingsContext.Provider>

    );

};

export const useSettings =
  () => useContext(SettingsContext);