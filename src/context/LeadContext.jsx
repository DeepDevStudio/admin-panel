import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const LeadContext = createContext();

const defaultLeads = [
  {
    id: "LD-001",
    date: "01 Jun 2026",
    name: "Rahul Sharma",
    phone: "9876543210",
    route: "Delhi → Agra",
    source: "Website",
    status: "New",
    assignedTo: "Deepanshu",
  },
  {
    id: "LD-002",
    date: "01 Jun 2026",
    name: "Amit Kumar",
    phone: "9876543211",
    route: "Delhi → Jaipur",
    source: "WhatsApp",
    status: "Follow Up",
    assignedTo: "Rahul",
  },
  {
    id: "LD-003",
    date: "02 Jun 2026",
    name: "Vikas Singh",
    phone: "9876543212",
    route: "Delhi → Chandigarh",
    source: "Call",
    status: "Converted",
    assignedTo: "Aman",
  },
];

export function LeadProvider({ children }) {
  const [leads, setLeads] = useState(() => {
    const savedLeads =
      localStorage.getItem("leads");

    return savedLeads
      ? JSON.parse(savedLeads)
      : defaultLeads;
  });

  useEffect(() => {
    localStorage.setItem(
      "leads",
      JSON.stringify(leads)
    );
  }, [leads]);

  const addLead = (lead) => {
  setLeads((prev) => [
    lead,
    ...prev,
  ]);
};

  const updateLead = (id, updatedLead) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? {
              ...lead,
              ...updatedLead,
            }
          : lead
      )
    );
  };

  const deleteLead = (id) => {
    setLeads((prev) =>
      prev.filter(
        (lead) => lead.id !== id
      )
    );
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        addLead,
        updateLead,
        deleteLead,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  return useContext(LeadContext);
}