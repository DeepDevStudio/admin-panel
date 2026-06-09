import PageHeader from "../components/PageHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";
import { useLeads } from "../context/LeadContext";

function Leads() {
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showAddLead, setShowAddLead] =
    useState(false);

  const [selectedLead, setSelectedLead] =
    useState(null);

  const [editingLead, setEditingLead] =
    useState(null);

  const [editName, setEditName] =
    useState("");

  const [editPhone, setEditPhone] =
    useState("");

  const [editRoute, setEditRoute] =
    useState("");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [leadName, setLeadName] =
    useState("");

  const [leadPhone, setLeadPhone] =
    useState("");

  const [leadRoute, setLeadRoute] =
    useState("");

  const [leadSource, setLeadSource] =
    useState("Website");



  const navigate = useNavigate();
  const { addBooking } = useBookings();


  const {
    leads,
    addLead,
    updateLead,
    deleteLead,
  } = useLeads();

  const handleSaveLead = () => {
    if (!leadName || !leadPhone || !leadRoute) {
      alert("Please fill all fields");
      return;
    }

    addLead({
      id: `LD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      name: leadName,
      phone: leadPhone,
      route: leadRoute,
      source: leadSource,
      status: "New",
      assignedTo: "Admin",
    });

    setLeadName("");
    setLeadPhone("");
    setLeadRoute("");
    setLeadSource("Website");

    setShowAddLead(false);
  };

  const handleConvertLead = (lead) => {
    const booking = {
      id: `GMC-${Date.now()}`,
      date: lead.date,
      customer: lead.name,
      route: lead.route,
      amount: "₹0",
      vendor: "-",
      driver: "-",
      status: "New",
      profit: "₹0",
    };

    addBooking(booking);

    updateLead(lead.id, {
      status: "Converted",
    });

    navigate("/bookings");
  };
  const getStatusStyle = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";

      case "Follow Up":
        return "bg-yellow-100 text-yellow-700";

      case "Converted":
        return "bg-green-100 text-green-700";

      case "Lost":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };
  const filteredLeads = leads.filter(
    (lead) => {
      const matchesSearch =
        lead.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        lead.phone.includes(
          searchTerm
        ) ||
        lead.route
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "All" ||
        lead.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );
  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const followUps = leads.filter(
    (lead) => lead.status === "Follow Up"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;
  return (
    <div>
      {/* Header */}

      <div className="mb-8 flex items-start justify-between">
        <PageHeader
          title="Leads"
          description="Manage customer enquiries and leads"
        />

        <button
          onClick={() =>
            setShowAddLead(true)
          }
          className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500"
        >
          + Add Lead
        </button>
      </div>


      {/* Summary Cards */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Total Leads
          </p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">

            {totalLeads}
          </h3>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            New Leads
          </p>

          {/* <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900"> */}
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-blue-600">
            {newLeads}
          </h3>
        </div>

        <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Follow Ups
          </p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-yellow-600">
            {followUps}
          </h3>
        </div>


        <div className="rounded-2xl border border-green-100 bg-green-50 p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Converted
          </p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-green-600">
            {convertedLeads}
          </h3>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-md">
        <div className="grid gap-4 md:grid-cols-4">
          <input
            type="text"
            placeholder="Search by name, phone or route..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option>All</option>
            <option>New</option>
            <option>Follow Up</option>
            <option>Converted</option>
            <option>Lost</option>
          </select>

          <input
            type="date"
            className="rounded-lg border border-gray-300 px-4 py-2"
          />

          <button className="rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 hover:bg-gray-50 hover:shadow-sm">
            Export Leads
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Lead Pipeline
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track and manage customer enquiries
            </p>
          </div>

          <button className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50">
            Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gradient-to-r from-slate-50 to-yellow-50">
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Lead ID
                </th>

                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Date
                </th>

                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Customer
                </th>

                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Phone
                </th>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Route
                </th>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Source
                </th>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Status
                </th>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Assigned To
                </th>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>

           <tbody>

  {filteredLeads.map((lead) => (
    <tr
      key={lead.id}
      className="border-b transition-colors duration-200 hover:bg-yellow-50"
    >
      <td className="p-4 font-medium">
        {lead.id}
      </td>

      <td className="p-4">
        {lead.date}
      </td>

      <td className="p-4">
        {lead.name}
      </td>

      <td className="p-4">
        {lead.phone}
      </td>

      <td className="p-4">
        {lead.route}
      </td>

      <td className="p-4">
        {lead.source}
      </td>

      <td className="p-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
            lead.status
          )}`}
        >
          {lead.status}
        </span>
      </td>

      <td className="p-4">
        {lead.assignedTo}
      </td>

      <td className="p-4">
        <div className="flex gap-2">
          <button
            onClick={() =>
              setSelectedLead(lead)
            }
            className="rounded-xl bg-black px-3 py-2 text-sm text-white transition-all duration-300 hover:scale-105"
          >
            View
          </button>

          <button
            onClick={() => {
              setEditingLead(lead);
              setEditName(lead.name);
              setEditPhone(lead.phone);
              setEditRoute(lead.route);
            }}
            className="rounded-xl border border-gray-300 px-3 py-2 text-sm transition-all duration-300 hover:bg-gray-50"
          >
            Edit
          </button>

          <button
            onClick={() =>
              handleConvertLead(lead)
            }
            className="rounded-xl border border-green-500 px-3 py-2 text-sm text-green-700 transition-all duration-300 hover:bg-green-50"
          >
            Convert
          </button>
        </div>
      </td>
    </tr>
  ))}

  {filteredLeads.length === 0 && (
    <tr>
      <td
        colSpan="9"
        className="p-12 text-center"
      >
        <p className="text-lg font-semibold text-gray-700">
          No leads found
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Try changing filters or add a new lead.
        </p>
      </td>
    </tr>
  )}

</tbody>
          </table>
        </div>
      </div>

      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Lead Details
              </h2>

              <button
                onClick={() =>
                  setSelectedLead(null)
                }
                className="text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">
                  Lead ID
                </p>
                <p className="font-medium">
                  {selectedLead.id}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Date
                </p>
                <p className="font-medium">
                  {selectedLead.date}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Customer
                </p>
                <p className="font-medium">
                  {selectedLead.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Phone
                </p>
                <p className="font-medium">
                  {selectedLead.phone}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Route
                </p>
                <p className="font-medium">
                  {selectedLead.route}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Source
                </p>
                <p className="font-medium">
                  {selectedLead.source}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  Status
                </p>

                <p className="font-medium">
                  {selectedLead.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}


      {editingLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Edit Lead
              </h2>

              <button
                onClick={() =>
                  setEditingLead(null)
                }
                className="text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4">
              <input
                value={editName}
                onChange={(e) =>
                  setEditName(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <input
                value={editPhone}
                onChange={(e) =>
                  setEditPhone(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <input
                value={editRoute}
                onChange={(e) =>
                  setEditRoute(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <button
                onClick={() => {
                  updateLead(editingLead.id, {
                    name: editName,
                    phone: editPhone,
                    route: editRoute,
                  });

                  setEditingLead(null);
                }}
                className="rounded-xl bg-yellow-400 py-3 font-semibold text-black hover:bg-yellow-500"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}


      {showAddLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Add New Lead
              </h2>

              <button
                onClick={() =>
                  setShowAddLead(false)
                }
                className="text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Customer Name"
                value={leadName}
                onChange={(e) =>
                  setLeadName(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={leadPhone}
                onChange={(e) =>
                  setLeadPhone(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <input
                type="text"
                placeholder="Route"
                value={leadRoute}
                onChange={(e) =>
                  setLeadRoute(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              />

              <select
                value={leadSource}
                onChange={(e) =>
                  setLeadSource(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3"
              >
                <option>Website</option>
                <option>WhatsApp</option>
                <option>Call</option>
                <option>Reference</option>
              </select>

              <button
                onClick={handleSaveLead}
                className="rounded-xl bg-yellow-400 py-3 font-semibold text-black hover:bg-yellow-500"
              >
                Save Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Leads;