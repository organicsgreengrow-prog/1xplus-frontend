import axios from "axios";

import API_URL from "../config/api";

export const checkLabStatus =
  async () => {

    try {

      const lab =
        JSON.parse(
          localStorage.getItem(
            "lab"
          )
        );

      if (!lab) return false;

      const res =
        await axios.get(

          `http://localhost:5000/api/labs/${lab._id}`

        );

      // BLOCK CHECK

      if (

        res.data.subscriptionStatus ===
        "blocked"

      ) {

        localStorage.clear();

        window.location.href =
          "/login";

      }

    } catch (error) {

      console.log(error);

    }

  };