import {
  useState,
} from "react";

import axios from "axios";
import API_URL from "../../config/api";

import {
  useNavigate,
  Link,
} from "react-router-dom";

export default function Register() {

  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({

      labName: "",
      ownerName: "",
      email: "",
      password: "",
      mobile: "",
      address: "",

    });

  // HANDLE INPUT

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  // REGISTER

  const handleRegister =
    async (e) => {

      e.preventDefault();

      setLoading(true);

      try {

        await axios.post(

          `${API_URL}/api/auth/register`,

          formData

        );

        alert(
          "Registration Successful ✅ Wait for admin approval."
        );

        navigate("/login");

      } catch (error) {

        alert(

          error.response?.data
            ?.message ||

          "Registration Failed"

        );

      }

      setLoading(false);

    };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-5 py-10">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-[700px]">

        {/* HEADER */}

        <h1 className="text-6xl font-black text-blue-600 mb-2">

          1XPLUS

        </h1>

        <p className="text-xl text-gray-600">

          Create Pathology Lab Account

        </p>

        <p className="text-sm text-gray-400 mt-2 mb-10">

          Powered by 1XPLUS Softwares

        </p>

        {/* FORM */}

        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >

          <div className="grid grid-cols-2 gap-5">

            <input
              type="text"
              name="labName"
              placeholder="Lab Name"
              value={formData.labName}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

            <input
              type="text"
              name="ownerName"
              placeholder="Owner Name"
              value={formData.ownerName}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Lab Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:border-blue-500"
              required
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white p-4 rounded-2xl text-lg font-bold mt-5"
          >

            {loading
              ? "Creating Account..."
              : "Register Lab"}

          </button>

        </form>

        {/* LOGIN */}

        <div className="mt-8 text-center">

          <p className="text-gray-500">

            Already have account?

          </p>

          <Link
            to="/login"
            className="text-blue-600 font-bold mt-2 inline-block hover:underline"
          >

            Login Here

          </Link>

        </div>

        {/* FOOTER */}

        <div className="mt-10 border-t pt-5 text-center">

          <p className="text-sm text-gray-400">

            © 2026 1XPLUS Softwares

          </p>

          <p className="text-sm text-gray-400 mt-1">

            Support: 9119151541

          </p>

        </div>

      </div>

    </div>

  );

}