import {
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
  Link,
} from "react-router-dom";

export default function Login() {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",
      password: "",

    });

  const [loading, setLoading] =
    useState(false);

  // HANDLE INPUT

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  // GENERATE DEVICE ID

  const getDeviceId = () => {

    let deviceId =
      localStorage.getItem(
        "deviceId"
      );

    if (!deviceId) {

      deviceId =
        crypto.randomUUID();

      localStorage.setItem(
        "deviceId",
        deviceId
      );

    }

    return deviceId;

  };

  // LOGIN

  const handleLogin =
    async (e) => {

      e.preventDefault();

      setLoading(true);

      try {

        const res =
          await axios.post(

            "http://localhost:5000/api/auth/login",

            {

              email:
                formData.email,

              password:
                formData.password,

              deviceId:
                getDeviceId(),

            }

          );

        // SAVE TOKEN

        localStorage.setItem(

          "token",

          res.data.token

        );

        // SAVE LAB DATA

        localStorage.setItem(

          "lab",

          JSON.stringify(
            res.data.lab
          )

        );

        alert(
          "Login Successful ✅"
        );

        navigate("/");

      } catch (error) {

        alert(

          error.response?.data
            ?.message ||

          "Login Failed"

        );

      }

      setLoading(false);

    };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-5">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-[500px]">

        {/* LOGO */}

        <h1 className="text-6xl font-black text-blue-600 mb-2">

          1XPLUS

        </h1>

        <p className="text-xl text-gray-600">

          Pathology Lab Management Software

        </p>

        <p className="text-sm text-gray-400 mt-2 mb-10">

          Powered by 1XPLUS Softwares

        </p>

        {/* FORM */}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white p-4 rounded-2xl text-lg font-bold"
          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>

        </form>

        {/* REGISTER */}

        <div className="mt-8 text-center">

          <p className="text-gray-500">

            New Lab Registration?

          </p>

          <Link
            to="/register"
            className="text-blue-600 font-bold mt-2 inline-block hover:underline"
          >

            Create Lab Account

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