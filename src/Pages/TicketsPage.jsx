import { useEffect, useState } from "react";
import {
  fetchTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../utils/ticketApi";
import TicketCard from "../Components/TicketCard";
import TicketForm from "../Components/TicketForm";

export default function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    load();
  }, []);

  function load() {
    setLoading(true);
    fetchTickets()
      .then((data) => {
        setTickets(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load tickets. Please retry.");
        setLoading(false);
      });
  }

  async function handleCreate(ticket) {
    try {
      const created = await createTicket(ticket);
      setTickets((prev) => [created, ...prev]);
      setMessage("Ticket created successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to create ticket.");
    }
  }

  async function handleUpdate(id, changes) {
    try {
      const updated = await updateTicket(id, changes);
      setTickets((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setMessage("Ticket updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to update ticket.");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this ticket?")) return;
    try {
      await deleteTicket(id);
      setTickets((prev) => prev.filter((t) => t.id !== id));
      setMessage("Ticket deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to delete ticket.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
            🎟️ Ticket Management
          </h2>
          <button
            onClick={load}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Refresh
          </button>
        </header>

        {/* Alerts */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 border border-red-300 text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 border border-green-300 text-green-700">
            {message}
          </div>
        )}

        {/* Ticket Form */}
        <section className="mb-8 bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Create New Ticket
          </h3>
          <TicketForm onSubmit={handleCreate} />
        </section>

        {/* Ticket List */}
        <section>
          {loading ? (
            <div className="flex justify-center items-center h-40 text-gray-500 text-lg">
              Loading tickets...
            </div>
          ) : tickets.length === 0 ? (
            <div className="bg-white p-8 text-center rounded-xl shadow-md border border-gray-100 text-gray-500">
              No tickets yet. Create one above to get started.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tickets.map((t) => (
                <TicketCard
                  key={t.id}
                  ticket={t}
                  onUpdate={handleUpdate}
                  onDelete={() => handleDelete(t.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
