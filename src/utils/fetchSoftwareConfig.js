import axios from "axios";

export const fetchSoftwareConfig =
  async () => {

    try {

      const res =
        await axios.get(

          "http://localhost:5000/api/software-config"

        );

      // SAVE CONFIG

      localStorage.setItem(

        "softwareConfig",

        JSON.stringify(
          res.data
        )

      );

      return res.data;

    } catch (error) {

      console.log(error);

    }

  };