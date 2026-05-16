import { Bell, Search, User } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-8">
      
      <div className="relative w-[400px]">
        <Search
          className="absolute left-4 top-3 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search any bills, reports"
          className="w-full pl-11 pr-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center gap-4">
        
        <button className="p-3 border rounded-xl hover:bg-gray-50">
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-3 border px-4 py-2 rounded-xl">
          
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <h4 className="font-semibold leading-none">
              Aryan Labs
            </h4>

            <p className="text-sm text-gray-500">
              Admin
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}