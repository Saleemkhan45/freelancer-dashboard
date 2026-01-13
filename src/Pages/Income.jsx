import { motion } from "framer-motion";
import taskStore from "../Store/taskStore";
import clientStore from "../Store/clientStore";
import incomeStore from "../Store/incomeStore";
import GlassCard from "../Components/GlassCard";
import { CheckCircle, DollarSign } from "lucide-react";

export default function Income() {
  const { tasks } = taskStore();
  const { clients } = clientStore();
  const { paidTasks, markAsPaid } = incomeStore();

  const completedTasks = tasks.filter(
    (t) => t.status === "completed"
  );

  const getClient = (id) =>
    clients.find((c) => c.id === id);

  const incomeData = completedTasks.map((task) => {
    const client = getClient(task.clientId);
    return {
      ...task,
      clientName: client?.name || "Unknown",
      amount: task.hours * (client?.rate || 0),
      paid: paidTasks.includes(task.id),
    };
  });

  const totalIncome = incomeData
    .filter((t) => t.paid)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <motion.div
      className="space-y-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* HEADER (UNCHANGED) */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          Income
        </h1>
        <p className="text-gray-500 mt-2">
          Track earnings from completed tasks
        </p>
      </div>

      {/* KPI (UNCHANGED) */}
      <GlassCard>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Total Income
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">
              ${totalIncome.toFixed(2)}
            </h2>
          </div>
          <div className="p-4 rounded-full bg-green-500/10 text-green-600">
            <DollarSign size={28} />
          </div>
        </div>
      </GlassCard>

      {/* ================= MOBILE VIEW ================= */}
      <div className="space-y-4 md:hidden">
        {incomeData.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border p-4 space-y-3"
          >
            <div>
              <p className="text-xs text-gray-500">Task</p>
              <p className="font-semibold text-gray-900">
                {task.title}
              </p>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Client</span>
              <span className="text-gray-700">
                {task.clientName}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Hours</span>
              <span>{task.hours}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-900">
                ${task.amount}
              </span>

              {task.paid ? (
                <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                  <CheckCircle size={16} />
                  Paid
                </span>
              ) : (
                <button
                  onClick={() => markAsPaid(task.id)}
                  className="text-xs px-3 py-1 rounded-lg bg-gray-900 text-white"
                >
                  Mark Paid
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {incomeData.length === 0 && (
          <p className="text-center text-gray-500 py-8">
            No completed tasks yet
          </p>
        )}
      </div>

      {/* ================= DESKTOP VIEW (UNCHANGED) ================= */}
      <GlassCard className="hidden md:block overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-gray-500">
                <th className="py-3">Task</th>
                <th>Client</th>
                <th>Hours</th>
                <th>Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {incomeData.map((task) => (
                <tr
                  key={task.id}
                  className="border-b hover:bg-white/40 transition"
                >
                  <td className="py-3 font-medium">
                    {task.title}
                  </td>
                  <td>{task.clientName}</td>
                  <td>{task.hours}</td>
                  <td className="font-semibold">
                    ${task.amount}
                  </td>
                  <td>
                    {task.paid ? (
                      <span className="text-green-600 font-medium flex items-center gap-1">
                        <CheckCircle size={16} />
                        Paid
                      </span>
                    ) : (
                      <span className="text-yellow-600 font-medium">
                        Unpaid
                      </span>
                    )}
                  </td>
                  <td>
                    {!task.paid && (
                      <button
                        onClick={() => markAsPaid(task.id)}
                        className="text-sm px-3 py-1 rounded bg-gray-900 text-white hover:bg-gray-700 transition"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {incomeData.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10 text-gray-500"
                  >
                    No completed tasks yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  );
}
