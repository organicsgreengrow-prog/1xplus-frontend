import { useEffect, useState } from "react";

export default function Tests() {

  const [tests, setTests] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
  });

  // Load Tests
  useEffect(() => {

    const savedTests =
      JSON.parse(localStorage.getItem("labTests")) || [];

    setTests(savedTests);

  }, []);

  // Save Tests
  const saveTests = (updatedTests) => {

    setTests(updatedTests);

    localStorage.setItem(
      "labTests",
      JSON.stringify(updatedTests)
    );

  };

  // Add Test
  const addTest = () => {

    if (
      !formData.name ||
      !formData.category ||
      !formData.price
    ) {
      alert("Fill all fields");
      return;
    }

    const newTest = {
      id: Date.now(),
      ...formData,
    };

    const updatedTests = [...tests, newTest];

    saveTests(updatedTests);

    setFormData({
      name: "",
      category: "",
      price: "",
    });

  };

  // Delete Test
  const deleteTest = (id) => {

    const updatedTests =
      tests.filter((test) => test.id !== id);

    saveTests(updatedTests);

  };

  return (

    <div className="p-6">

      <h1 className="text-4xl font-bold mb-6">
        Test Management
      </h1>

      {/* Add Test */}

      <div className="bg-white p-6 rounded-2xl border mb-6">

        <h2 className="text-2xl font-semibold mb-4">
          Add New Test
        </h2>

        <div className="grid grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Test Name"
            className="border p-3 rounded-xl"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Category"
            className="border p-3 rounded-xl"
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Price"
            className="border p-3 rounded-xl"
            value={formData.price}
            onChange={(e) =>
              setFormData({
                ...formData,
                price: e.target.value,
              })
            }
          />

        </div>

        <button
          onClick={addTest}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Add Test
        </button>

      </div>

      {/* Tests Table */}

      <div className="bg-white p-6 rounded-2xl border">

        <h2 className="text-2xl font-semibold mb-4">
          All Tests
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-4">
                Test Name
              </th>

              <th className="text-left p-4">
                Category
              </th>

              <th className="text-left p-4">
                Price
              </th>

              <th className="text-left p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {tests.map((test) => (

              <tr
                key={test.id}
                className="border-b"
              >

                <td className="p-4">
                  {test.name}
                </td>

                <td className="p-4">
                  {test.category}
                </td>

                <td className="p-4">
                  ₹{test.price}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      deleteTest(test.id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}