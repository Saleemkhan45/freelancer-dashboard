import StatCard from "../Components/StatCard";
import taskStore from "../Store/taskStore";
import clientStore from "../Store/clientStore";
import incomeStore from "../Store/incomeStore";
import IncomeChart from "../Components/income/IncomeChart";
import TaskStatusChart from "../Components/tasks/TaskStatusChart";
import GlassCard from "../Components/GlassCard";
import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export default function Dashboard() {
  const { tasks } = taskStore();
  const { clients } = clientStore();
  const { paidTasks } = incomeStore();

  /* -------- STATS -------- */
  const completedTasks = tasks.filter(t => t.status === "completed");
  const unpaidTasks = completedTasks.filter(t => !paidTasks.includes(t.id));

  /* -------- KPI TREND -------- */
  const now = new Date();
  const last7 = new Date(now.setDate(now.getDate() - 7));
  const prev7 = new Date(new Date().setDate(new Date().getDate() - 14));

  const currentTasks = tasks.filter(
    t => t.createdAt && new Date(t.createdAt) >= last7
  );

  const previousTasks = tasks.filter(
    t =>
      t.createdAt &&
      new Date(t.createdAt) >= prev7 &&
      new Date(t.createdAt) < last7
  );

  const taskTrend =
    previousTasks.length === 0
      ? currentTasks.length > 0
        ? 100
        : 0
      : Math.round(
          ((currentTasks.length - previousTasks.length) /
            previousTasks.length) *
            100
        );

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="space-y-8 sm:space-y-12 px-4 sm:px-6 lg:px-8 pb-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* HEADER */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
          Dashboard
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Real-time overview of your freelance business
        </p>
      </div>

      {/* KPI CARDS */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        initial="hidden"
        animate="visible"
        variants={{ visible: { staggerChildren: 0.1 } }}
      >
        <motion.div variants={cardVariants}>
          <StatCard title="Clients" value={clients.length} icon={<Users />} />
        </motion.div>

        <motion.div variants={cardVariants}>
          <StatCard
            title="Tasks"
            value={tasks.length}
            trend={taskTrend}
            icon={<ClipboardList />}
          />
        </motion.div>

        <motion.div variants={cardVariants}>
          <StatCard
            title="Completed"
            value={completedTasks.length}
            icon={<CheckCircle />}
          />
        </motion.div>

        <motion.div variants={cardVariants}>
          <StatCard
            title="Unpaid"
            value={unpaidTasks.length}
            icon={<AlertTriangle />}
          />
        </motion.div>
      </motion.div>

      {/* ANALYTICS */}
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Analytics
          </h2>
          <span className="text-xs sm:text-sm text-gray-500">
            Updated live
          </span>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard>
            <div className="h-[320px] sm:h-[380px] overflow-hidden">
              <IncomeChart />
            </div>
          </GlassCard>

          <GlassCard>
            <div className="h-[320px] sm:h-[380px] overflow-hidden">
              <TaskStatusChart />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}