import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import taskStore from "../../Store/taskStore";
import clientStore from "../../Store/clientStore";

export default function IncomeChart() {
  const { tasks } = taskStore();
  const { clients } = clientStore();

  const getRate = (id) =>
    clients.find((c) => c.id === id)?.rate || 0;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  );

  const data = completedTasks.map((task) => ({
    name: task.title,
    income: task.hours * getRate(task.clientId),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="font-semibold mb-4 text-gray-800">
        💰 Income per Task
      </h3>

      {data.length === 0 ? (
        <p className="text-gray-500">No completed tasks</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="name" tick={{ fill: "#6B7280" }} />
            <YAxis tick={{ fill: "#6B7280" }} />
            <Tooltip
              cursor={{ fill: "rgba(99,102,241,0.1)" }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              }}
            />
            <Bar
              dataKey="income"
              fill="url(#incomeGradient)"
              radius={[8, 8, 0, 0]}
              animationDuration={1200}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
