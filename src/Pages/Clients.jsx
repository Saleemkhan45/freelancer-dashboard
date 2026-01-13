import { useState } from "react";
import ClientForm from "../Components/clients/ClientForm";
import ClientList from "../Components/clients/ClientList";
import GlassCard from "../Components/GlassCard";
import { motion } from "framer-motion"; 

export default function Clients() {
  const [editingClient, setEditingClient] = useState(null);
  const [search, setSearch] = useState("");

  return (
    <motion.div
      className="space-y-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Clients
        </h1>
        <p className="text-gray-600 mt-1">
          Manage your freelance clients professionally
        </p>
      </div>

      {/* Search Section */}
      <GlassCard>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search clients by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border bg-white/70 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </GlassCard>

      {/* System Clients Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          System Clients
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add / Edit Client */}
          <GlassCard>
            <ClientForm
              editingClient={editingClient}
              setEditingClient={setEditingClient}
            />
          </GlassCard>

          {/* Client List */}
          <GlassCard>
            <ClientList
              setEditingClient={setEditingClient}
              search={search}
            />
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}
