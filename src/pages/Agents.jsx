import {
  useEffect,
  useState,
} from "react";

import {
  loadLabData,
  saveLabData,
} from "../utils/storage";

export default function Agents() {

  const [agents, setAgents] =
    useState([]);

  const [agentData, setAgentData] =
    useState({

      name: "",
      mobile: "",
      email: "",
      area: "",
      address: "",
      commission: "",
      notes: "",

    });

  // LOAD AGENTS

  useEffect(() => {

    const savedAgents =
      loadLabData("agents");

    setAgents(savedAgents);

  }, []);

  // SAVE AGENT

  const saveAgent = () => {

    if (!agentData.name) {

      alert(
        "Enter agent name"
      );

      return;

    }

    const newAgent = {

      id: Date.now(),

      ...agentData,

      createdAt:
        new Date(),

    };

    const updatedAgents = [

      ...agents,

      newAgent,

    ];

    setAgents(updatedAgents);

    // SAVE LAB-WISE

    saveLabData(
      "agents",
      updatedAgents
    );

    // RESET FORM

    setAgentData({

      name: "",
      mobile: "",
      email: "",
      area: "",
      address: "",
      commission: "",
      notes: "",

    });

    alert(
      "Agent Added Successfully ✅"
    );

  };

  // DELETE AGENT

  const deleteAgent = (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this agent?"
      );

    if (!confirmDelete)
      return;

    const updatedAgents =

      agents.filter(

        (agent) =>

          agent.id !== id

      );

    setAgents(updatedAgents);

    saveLabData(
      "agents",
      updatedAgents
    );

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold text-blue-600">

          Agents Management

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage referral agents

        </p>

      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl shadow p-8 mb-10">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">

            Add Agent

          </h2>

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-2xl font-bold">

            {agents.length} Agents

          </span>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Agent Name"
            value={agentData.name}
            onChange={(e) =>
              setAgentData({

                ...agentData,

                name:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Mobile Number"
            value={agentData.mobile}
            onChange={(e) =>
              setAgentData({

                ...agentData,

                mobile:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={agentData.email}
            onChange={(e) =>
              setAgentData({

                ...agentData,

                email:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="text"
            placeholder="Area / City"
            value={agentData.area}
            onChange={(e) =>
              setAgentData({

                ...agentData,

                area:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            type="number"
            placeholder="Commission %"
            value={agentData.commission}
            onChange={(e) =>
              setAgentData({

                ...agentData,

                commission:
                  e.target.value,

              })
            }
            className="border p-4 rounded-2xl"
          />

        </div>

        <textarea
          placeholder="Address"
          value={agentData.address}
          onChange={(e) =>
            setAgentData({

              ...agentData,

              address:
                e.target.value,

            })
          }
          className="border p-4 rounded-2xl w-full mt-6"
          rows="3"
        />

        <textarea
          placeholder="Notes"
          value={agentData.notes}
          onChange={(e) =>
            setAgentData({

              ...agentData,

              notes:
                e.target.value,

            })
          }
          className="border p-4 rounded-2xl w-full mt-6"
          rows="3"
        />

        <button
          onClick={saveAgent}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
        >

          Save Agent

        </button>

      </div>

      {/* AGENTS LIST */}

      <div className="bg-white rounded-3xl shadow p-8">

        <h2 className="text-3xl font-bold mb-8">

          All Agents

        </h2>

        {agents.length === 0 ? (

          <p className="text-gray-500">

            No agents added yet

          </p>

        ) : (

          <div className="space-y-6">

            {agents
              .slice()
              .reverse()
              .map((agent) => (

                <div
                  key={agent.id}
                  className="border rounded-2xl p-6"
                >

                  <div className="flex justify-between items-start">

                    <div>

                      <h3 className="text-2xl font-bold">

                        {agent.name}

                      </h3>

                      <p className="text-gray-500 mt-2">

                        {agent.area}

                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-blue-600 font-bold text-2xl">

                        {agent.commission}%

                      </p>

                      <p className="text-gray-500">

                        Commission

                      </p>

                    </div>

                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-8">

                    <p>

                      <span className="font-bold">

                        Mobile:

                      </span>{" "}

                      {agent.mobile}

                    </p>

                    <p>

                      <span className="font-bold">

                        Email:

                      </span>{" "}

                      {agent.email}

                    </p>

                    <p>

                      <span className="font-bold">

                        Area:

                      </span>{" "}

                      {agent.area}

                    </p>

                    <p>

                      <span className="font-bold">

                        Address:

                      </span>{" "}

                      {agent.address}

                    </p>

                  </div>

                  {agent.notes && (

                    <div className="mt-6">

                      <p className="font-bold">

                        Notes:

                      </p>

                      <p className="text-gray-600 mt-2">

                        {agent.notes}

                      </p>

                    </div>

                  )}

                  <div className="mt-8">

                    <button
                      onClick={() =>
                        deleteAgent(
                          agent.id
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
                    >

                      Delete Agent

                    </button>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>

    </div>

  );

}