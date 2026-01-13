import { motion } from "framer-motion";
import taskStore from "../../Store/taskStore";
import clientStore from "../../Store/clientStore";
import GlassCard from "../GlassCard";

const statusStyles = {
  pending: "bg-gray-200 text-gray-700",
  "in-progress": "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
};

export default function TaskTable() {
  const { tasks, updateTask, deleteTask } = taskStore();
  const clients = clientStore((state) => state.clients);

  const getClientName = (id) =>
    clients.find((c) => c.id === id)?.name || "Unknown";

  const updateStatus = (task, status) => {
    updateTask({ ...task, status });
  };

  return (
    <GlassCard className="w-full overflow-hidden">
      <h2 className="text-lg font-semibold mb-4 text-gray-900">
        Tasks
      </h2>

      {/* ================= MOBILE VIEW (CARDS) ================= */}
      <div className="space-y-3 md:hidden">
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border p-4 space-y-3"
          >
            <div>
              <p className="text-sm text-gray-500">Task</p>
              <p className="font-medium text-gray-900">
                {task.title}
              </p>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Client</span>
              <span className="text-gray-700">
                {getClientName(task.clientId)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Hours</span>
              <span className="text-gray-700">{task.hours}</span>
            </div>

            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[task.status]}`}
              >
                {task.status}
              </span>

              <div className="flex gap-3 text-sm">
                <button
                  onClick={() => updateStatus(task, "in-progress")}
                  className="text-blue-600"
                >
                  Start
                </button>
                <button
                  onClick={() => updateStatus(task, "completed")}
                  className="text-green-600"
                >
                  Done
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {tasks.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No tasks yet
          </p>
        )}
      </div>

      {/* ================= DESKTOP VIEW (TABLE) ================= */}
      <div className="hidden md:block">
        <table className="w-full">
          <thead className="bg-white/60 backdrop-blur border-b">
            <tr className="text-gray-600 text-sm">
              <th className="py-3 px-2 text-left">Task</th>
              <th className="py-3 px-2 text-left">Client</th>
              <th className="py-3 px-2">Hours</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <motion.tr
                key={task.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="border-b last:border-none hover:bg-white/40"
              >
                <td className="py-3 px-2 font-medium">
                  {task.title}
                </td>
                <td className="py-3 px-2 text-gray-600">
                  {getClientName(task.clientId)}
                </td>
                <td className="py-3 px-2 text-center">
                  {task.hours}
                </td>
                <td className="py-3 px-2 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[task.status]}`}
                  >
                    {task.status}
                  </span>
                </td>
                <td className="py-3 px-2 text-right space-x-3">
                  <button
                    onClick={() => updateStatus(task, "in-progress")}
                    className="text-blue-600 hover:underline"
                  >
                    Start
                  </button>
                  <button
                    onClick={() => updateStatus(task, "completed")}
                    className="text-green-600 hover:underline"
                  >
                    Done
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {tasks.length === 0 && (
          <p className="text-center text-gray-500 py-8">
            No tasks yet
          </p>
        )}
      </div>
    </GlassCard>
  );
}
