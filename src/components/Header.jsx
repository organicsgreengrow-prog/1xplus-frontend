import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-8">

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back to Aryan Labs
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-white border rounded-xl px-4 py-2 w-72">

          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="outline-none ml-2 w-full"
          />

        </div>

        <button className="bg-white border p-3 rounded-xl">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-3 bg-white border px-4 py-2 rounded-xl">

          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <h3 className="font-semibold text-sm">
              Aryan Labs
            </h3>

            <p className="text-xs text-gray-500">
              Admin
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}