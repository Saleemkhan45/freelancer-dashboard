import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import taskStore from "../../Store/taskStore";

const COLORS = ["#F59E0B", "#6366F1", "#22C55E"];

export default function TaskStatusChart() {
  const { tasks } = taskStore();

  const data = [
    {
      name: "Pending",
      value: tasks.filter((t) => t.status === "pending").length,
    },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === "in-progress").length,
    },
    {
      name: "Completed",
      value: tasks.filter((t) => t.status === "completed").length,
    },
  ];

  const totalTasks = data.reduce((acc, cur) => acc + cur.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow p-5 w-full"
    >
      <h3 className="font-semibold mb-4 text-gray-800">
        📊 Task Status Overview
      </h3>

      {/* 🔒 HEIGHT FIX (VERY IMPORTANT) */}
      <div className="w-full h-[260px] sm:h-[300px] overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              }}
            />

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              innerRadius={65}
              paddingAngle={4}
              animationDuration={1000}
              stroke="none"
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            {/* 🎯 CENTER TEXT */}
            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-indigo-600 text-2xl font-bold"
            >
              {totalTasks}
            </text>

            <text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-gray-400 text-sm"
            >
              Total Tasks
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
