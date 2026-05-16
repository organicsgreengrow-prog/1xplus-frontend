export const getLabStorageKey =
  (key) => {

    const lab =
      JSON.parse(
        localStorage.getItem(
          "lab"
        )
      );

    if (!lab) {

      return key;

    }

    return `${key}_${lab._id}`;

  };


// SAVE DATA

export const saveLabData =
  (key, data) => {

    localStorage.setItem(

      getLabStorageKey(key),

      JSON.stringify(data)

    );

  };


// LOAD DATA

export const loadLabData =
  (key) => {

    return (

      JSON.parse(

        localStorage.getItem(

          getLabStorageKey(key)

        )

      ) || []

    );

  };