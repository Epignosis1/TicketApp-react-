import React, { useState } from "react";

const STATUS_OPTIONS = ["open", "in_progress", "closed"];

export default function TicketForm({ initial = {}, onSubmit }) {
  const [title, setTitle] = useState(initial.title || "");
  const [status, setStatus] = useState(initial.status || "open");
  const [description, setDescription] = useState(initial.description || "");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!title.trim()) e.title = "Title is required.";
    if (!status || !STATUS_OPTIONS.includes(status))
      e.status = `Status must be one of ${STATUS_OPTIONS.join(", ")}`;
    if (description && description.length > 1000)
      e.description = "Description too long (max 1000 chars).";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), status, description: description.trim() });
    setTitle("");
    setStatus("open");
    setDescription("");
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md"
    >
      <div className="mb-5">
        <label className="block text-gray-700 font-medium mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          className={`w-full px-4 py-2 border ${
            errors.title ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
          placeholder="Enter ticket title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div className="mb-5">
        <label className="block text-gray-700 font-medium mb-1">
          Status <span className="text-red-500">*</span>
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`w-full px-4 py-2 border ${
            errors.status ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white`}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ").toUpperCase()}
            </option>
          ))}
        </select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-600">{errors.status}</p>
        )}
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-1">
          Description <span className="text-gray-400 text-sm">(optional)</span>
        </label>
        <textarea
          rows={4}
          className={`w-full px-4 py-2 border ${
            errors.description ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none`}
          placeholder="Enter details about the ticket (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Save Ticket
        </button>
      </div>
    </form>
  );
}
