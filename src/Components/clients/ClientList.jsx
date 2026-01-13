import clientStore from "../../Store/clientStore";
import { Edit, Trash2, Mail, User } from "lucide-react";

export default function ClientList({ setEditingClient, search }) {
  const { clients, deleteClient } = clientStore();

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (filteredClients.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
        No clients found
      </p>
    );
  }

  return (
    <div className="space-y-4 w-full overflow-hidden">
      
      {/* MOBILE VIEW (Cards) */}
      <div className="space-y-4 md:hidden">
        {filteredClients.map((client) => (
          <div
            key={client.id}
            className="bg-white/70 backdrop-blur-xl border rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold">
                {client.name?.charAt(0)}
              </div>

              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">
                  {client.name}
                </h3>
                <p className="text-sm text-gray-500 truncate">
                  {client.email}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingClient(client)}
                className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200"
              >
                <Edit size={16} />
              </button>

              <button
                onClick={() => deleteClient(client.id)}
                className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW (Table-like) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b">
              <th className="py-3 pr-4">Client</th>
              <th className="py-3 pr-4">Email</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredClients.map((client) => (
              <tr
                key={client.id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold">
                      {client.name?.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-900 truncate">
                      {client.name}
                    </span>
                  </div>
                </td>

                <td className="py-4 pr-4 text-gray-600 truncate">
                  {client.email}
                </td>

                <td className="py-4 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      onClick={() => setEditingClient(client)}
                      className="p-2 rounded-lg hover:bg-blue-100 text-blue-600"
                    >
                      <Edit size={16} />
                    </button>

                    <button
                      onClick={() => deleteClient(client.id)}
                      className="p-2 rounded-lg hover:bg-red-100 text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
