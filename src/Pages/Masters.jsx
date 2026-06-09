import PageHeader from "../components/PageHeader";
import { useState } from "react";
import {
  vendors,
  drivers,
  agents,
  carTypes,
  gateways,
} from "../data/masterData";

function Masters() {
  const [activeTab, setActiveTab] =
    useState("vendors");

  const [showForm, setShowForm] =
    useState(false);

  const tabs = [
    {
      key: "vendors",
      label: "Vendors",
    },
    {
      key: "drivers",
      label: "Drivers",
    },
    {
      key: "agents",
      label: "Agents",
    },
    {
      key: "cars",
      label: "Cars",
    },
    {
      key: "gateways",
      label: "Gateways",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "vendors":
        return (
          <>
            <MasterHeader
              title="Vendors"
              onAdd={() =>
                setShowForm(true)
              }
            />

            <MasterTable
              headers={[
                "Vendor Name",
                "Status",
                "Action",
              ]}
              rows={vendors.map(
                (vendor) => [
                  vendor,
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>,
                  "Edit",
                ]
              )}
            />
          </>
        );

      case "drivers":
        return (
          <>
            <MasterHeader
              title="Drivers"
              onAdd={() =>
                setShowForm(true)
              }
            />

            <MasterTable
              headers={[
                "Driver Name",
                "Phone",
                "Status",
                "Action",
              ]}
              rows={drivers.map(
                (driver) => [
                  driver.name,
                  driver.phone,
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>,
                  "Edit",
                ]
              )}
            />
          </>
        );

      case "agents":
        return (
          <>
            <MasterHeader
              title="Agents"
              onAdd={() =>
                setShowForm(true)
              }
            />

            <MasterTable
              headers={[
                "Agent Name",
                "Status",
                "Action",
              ]}
              rows={agents.map(
                (agent) => [
                  agent,
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>,
                  "Edit",
                ]
              )}
            />
          </>
        );

      case "cars":
        return (
          <>
            <MasterHeader
              title="Car Types"
              onAdd={() =>
                setShowForm(true)
              }
            />

            <MasterTable
              headers={[
                "Car Type",
                "Status",
                "Action",
              ]}
              rows={carTypes.map(
                (car) => [
                  car,
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>,
                  "Edit",
                ]
              )}
            />
          </>
        );

      case "gateways":
        return (
          <>
            <MasterHeader
              title="Payment Gateways"
              onAdd={() =>
                setShowForm(true)
              }
            />

            <MasterTable
              headers={[
                "Gateway",
                "Status",
                "Action",
              ]}
              rows={gateways.map(
                (gateway) => [
                  gateway,
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>,
                  "Edit",
                ]
              )}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Header */}

      <PageHeader
        title="Masters"
        description="Manage vendors, drivers, agents, cars and gateways"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-5">
        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md"> */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Vendors
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-600">
            {vendors.length}
          </h3>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md"> */}
        <div className="rounded-2xl border border-green-100 bg-green-50 p-5 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Drivers
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-600">
            {drivers.length}
          </h3>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md"> */}
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Agents
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-600">
            {agents.length}
          </h3>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md"> */}
        <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Cars
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-600">
            {carTypes.length}
          </h3>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md"> */}
        <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-5 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Gateways
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-600">
            {gateways.length}
          </h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setShowForm(false);
            }}
            className={`rounded-xl px-5 py-2.5 font-medium transition-all duration-300 ${activeTab === tab.key
              // ? "bg-yellow-400 text-black"
              ? "bg-yellow-400 text-black shadow-md"
              : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Add Form */}
      {showForm && (
        // <div className="mb-6 rounded-2xl border border-yellow-300 bg-yellow-50 p-6 shadow-sm">s
        <div className="mb-6 rounded-2xl border border-yellow-300 bg-yellow-50 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Add New {activeTab}
            </h3>

            <button
              onClick={() =>
                setShowForm(false)
              }
              className="rounded-lg border px-3 py-1"
            >
              Close
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Name"
              className="rounded-lg border border-gray-300 px-4 py-2"
            />

            <input
              type="text"
              placeholder="Phone"
              className="rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>

          <button className="mt-4 rounded-lg bg-black px-5 py-2 text-white">
            Save
          </button>
        </div>
      )}

      {/* Content */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
        {renderContent()}
      </div>
    </div>
  );
}

function MasterHeader({
  title,
  onAdd,
}) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-gray-900">
        {title}
      </h2>

      <button
        onClick={onAdd}
        className="rounded-xl bg-yellow-400 px-4 py-2 font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500"
      >
        + Add New
      </button>
    </div>
  );
}

function MasterTable({
  headers,
  rows,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          {/* <tr className="border-b transition-colors duration-200 hover:bg-yellow-50"> */}
          <tr className="border-b bg-gradient-to-r from-slate-50 to-yellow-50">
            {headers.map(
              (header) => (
                <th
                  key={header}
                  className="p-4 text-left font-semibold"
                >
                  {header}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody>
  {rows.length > 0 ? (
    rows.map((row, index) => (
      <tr
        key={index}
        className="border-b hover:bg-slate-50"
      >
        {row.map((cell, cellIndex) => (
          <td
            key={cellIndex}
            className="p-4"
          >
            {cell}
          </td>
        ))}
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan={headers.length}
        className="p-12 text-center"
      >
        <p className="text-lg font-semibold text-gray-700">
          No records found
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Add a new record to get started.
        </p>
      </td>
    </tr>
  )}
</tbody>
      </table>
    </div>
  );
}

export default Masters;