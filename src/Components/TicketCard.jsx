import React, { useState } from 'react';
import TicketForm from './TicketForm';

const STATUS_COLORS = {
  open: 'border-green-300 bg-green-50 text-green-800',
  in_progress: 'border-amber-300 bg-amber-50 text-amber-800',
  closed: 'border-gray-300 bg-gray-50 text-gray-700',
};

export default function TicketCard({ ticket, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  function handleSave(changes) {
    onUpdate(ticket.id, changes);
    setEditing(false);
  }

  return (
    <div className={`p-4 rounded-xl shadow border ${STATUS_COLORS[ticket.status] || ''}`}>
      {!editing ? (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{ticket.title}</h3>
              <div className="text-sm text-gray-500">{ticket.description}</div>
            </div>
            <div className="text-sm">{ticket.status}</div>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="btn" onClick={()=>setEditing(true)}>Edit</button>
            <button className="btn btn-danger" onClick={onDelete}>Delete</button>
          </div>
        </>
      ) : (
        <TicketForm initial={ticket} onSubmit={handleSave} />
      )}
    </div>
  );
}
