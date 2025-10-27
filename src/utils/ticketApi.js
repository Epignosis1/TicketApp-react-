const TICKETS_KEY = 'ticketapp_tickets_v1';

function load() {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
}

function save(tickets) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

export function fetchTickets() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(load()), 250);
  });
}

export function createTicket(ticket) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const tickets = load();
      const id = Date.now().toString();
      const newTicket = { id, createdAt: new Date().toISOString(), ...ticket };
      tickets.unshift(newTicket);
      save(tickets);
      resolve(newTicket);
    }, 250);
  });
}

export function updateTicket(id, changes) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const tickets = load();
      const idx = tickets.findIndex(t => t.id === id);
      if (idx === -1) return reject(new Error('Ticket not found'));
      tickets[idx] = { ...tickets[idx], ...changes, updatedAt: new Date().toISOString() };
      save(tickets);
      resolve(tickets[idx]);
    }, 250);
  });
}

export function deleteTicket(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let tickets = load();
      tickets = tickets.filter(t => t.id !== id);
      save(tickets);
      resolve(true);
    }, 200);
  });
}