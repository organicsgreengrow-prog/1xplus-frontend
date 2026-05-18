import axios from "axios";

import API_URL from "../config/api";

export const checkForUpdates =
  async () => {

    try {

      // CURRENT VERSION

      const currentVersion =
        "1.0.0";

      // GET LATEST UPDATE

      const res =
        await axios.get(

          `${API_URL}/api/software-updates/latest`

        );

      const latestUpdate =
        res.data;

      // NO UPDATE FOUND

      if (!latestUpdate)
        return;

      // CHECK VERSION

      if (

        latestUpdate.version !==
        currentVersion

      ) {

        // PREVENT REPEATED POPUP

        const dismissedVersion =
          localStorage.getItem(
            "dismissedUpdate"
          );

        if (

          dismissedVersion ===
          latestUpdate.version

        ) {

          return;

        }

        // SHOW POPUP

        const confirmed =
          window.confirm(

            `🚀 New Software Update Available

Version: ${latestUpdate.version}

${latestUpdate.title}

${latestUpdate.description}

Press OK to refresh software.`

          );

        if (confirmed) {

          window.location.reload();

        } else {

          localStorage.setItem(

            "dismissedUpdate",

            latestUpdate.version

          );

        }

      }

    } catch (error) {

      console.log(error);

    }

  };