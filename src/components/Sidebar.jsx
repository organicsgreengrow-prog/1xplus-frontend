import {
  NavLink,
} from "react-router-dom";

export default function Sidebar() {

  // GET SOFTWARE CONFIG

  const config =
    JSON.parse(
      localStorage.getItem(
        "softwareConfig"
      )
    );

  // DEFAULT FALLBACK

  const menuItems = [

    {
      name: "Dashboard",
      path: "/",
      enabled: true,
    },

    {
      name: "New Bill",
      path: "/new-bill",
      enabled:
        config?.enableBilling ??
        true,
    },

    {
      name: "Tests",
      path: "/tests",
      enabled: true,
    },

    {
      name: "Doctors",
      path: "/doctors",
      enabled:
        config?.enableDoctors ??
        true,
    },

    {
      name: "Agents",
      path: "/agents",
      enabled:
        config?.enableAgents ??
        true,
    },

    {
      name: "Create Report",
      path: "/create-report",
      enabled:
        config?.enableReports ??
        true,
    },

    {
      name: "Reports",
      path: "/reports",
      enabled:
        config?.enableReports ??
        true,
    },

    {
      name: "GST Panel",
      path: "/gst",
      enabled:
        config?.enableGST ??
        true,
    },

    {
      name: "Settings",
      path: "/settings",
      enabled: true,
    },

  ];

  return (

    <div>

      {/* LOGO */}

      <h1 className="text-4xl font-black text-blue-600 mb-2">

        1XPLUS

      </h1>

      <p className="text-sm text-gray-400 mb-10">

        Pathology Lab Software

      </p>

      {/* SIDEBAR ITEMS */}

      <div className="space-y-4">

        {menuItems
          .filter(
            (item) =>
              item.enabled
          )
          .map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>

                `block p-5 rounded-2xl font-semibold transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 hover:bg-blue-100"
                }`

              }
            >

              {item.name}

            </NavLink>

          ))}

      </div>

    </div>

  );

}