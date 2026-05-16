import { useState, useEffect } from "react";

export default function Letterhead() {

  const [letterhead, setLetterhead] = useState("");

  useEffect(() => {

    const saved =
      localStorage.getItem("letterhead");

    if (saved) {
      setLetterhead(saved);
    }

  }, []);

  const handleUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      localStorage.setItem(
        "letterhead",
        reader.result
      );

      setLetterhead(reader.result);

      alert("Letterhead Uploaded ✅");

    };

    reader.readAsDataURL(file);

  };

  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold mb-2">
        Letterhead
      </h1>

      <p className="text-gray-500 mb-6">
        Upload lab letterhead
      </p>

      <div className="bg-white p-6 rounded-2xl border">

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
        />

        {letterhead && (

          <div className="mt-6">

            <img
              src={letterhead}
              alt="Letterhead"
              className="w-full rounded-xl border"
            />

          </div>

        )}

      </div>

    </div>
  );
}