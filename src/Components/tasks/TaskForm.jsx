import { useState } from "react";
import taskStore from "../../Store/taskStore"
import clientStore from "../../Store/clientStore";

export default function TaskForm() {
  const addTask = taskStore((state) => state.addTask);
  const clients = clientStore((state) => state.clients);

  const [form, setForm] = useState({
    title: "",
    clientId: "",
    hours: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({
      ...form,
      id: crypto.randomUUID(),
      status: "pending",
    });
    setForm({ title: "", clientId: "", hours: "" });
  };

  return (
  <div className="w-full max-w-full overflow-x-hidden">
    <form
      onSubmit={handleSubmit}
      className="
        bg-white/80 backdrop-blur
        rounded-xl
        p-4 sm:p-6
        shadow-sm
        grid grid-cols-1 sm:grid-cols-2
        gap-4
      "
    >
      {/* Task Title */}
      <input
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        placeholder="Task Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      {/* Client */}
      <select
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        value={form.clientId}
        onChange={(e) => setForm({ ...form, clientId: e.target.value })}
        required
      >
        <option value="">Select Client</option>
        {clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.name}
          </option>
        ))}
      </select>

      {/* Hours */}
      <input
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        placeholder="Hours"
        type="number"
        min="1"
        value={form.hours}
        onChange={(e) => setForm({ ...form, hours: e.target.value })}
        required
      />

      {/* Button */}
      <button
        className="
          sm:col-span-2
          bg-blue-600 hover:bg-blue-700
          text-white
          py-3
          rounded-lg
          font-medium
          transition
        "
      >
        Add Task
      </button>
    </form>
  </div>
);
}
