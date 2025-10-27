import  { useEffect, useState } from 'react';
import { Link,useNavigate } from 'react-router';
import { fetchTickets } from '../utils/ticketApi';
import { logout } from '../utils/auth';
export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets().then(setTickets).catch(() => setError('Failed to load tickets. Please retry.'));
  }, []);

  const total = tickets.length;
  const open = tickets.filter(t => t.status === 'open').length;
  const resolved = tickets.filter(t => t.status === 'closed').length;

  return (
    <div className="min-h-screen p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div>
          <Link to="/tickets" className="mr-4">Tickets</Link>
          <button onClick={() => { logout(); navigate('/auth/login'); }} className="cursor-pointer bg-blue-700 text-white p-1 rounded-full font-semibold">Logout</button>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl shadow bg-white"><h3>Total Tickets</h3><div className="text-3xl font-bold">{total}</div></div>
        <div className="p-6 rounded-xl shadow bg-white"><h3>Open Tickets</h3><div className="text-3xl font-bold">{open}</div></div>
        <div className="p-6 rounded-xl shadow bg-white"><h3>Resolved</h3><div className="text-3xl font-bold">{resolved}</div></div>
      </main>
      {error && <div className="mt-6 text-red-600">{error}</div>}
    </div>
  );
}
