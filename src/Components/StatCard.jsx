import GlassCard from "./GlassCard";
import { motion } from "framer-motion";

export default function StatCard({ title, value, trend }) {
  const isPositive = trend >= 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <GlassCard>
        <p className="text-sm text-gray-500">{title}</p>

        <h2 className="text-4xl font-bold text-gray-900 mt-3">
          {value}
        </h2>

        {trend !== undefined && (
          <div
            className={`mt-2 text-sm font-medium flex items-center gap-1 ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? "▲" : "▼"}
            {Math.abs(trend)}%
            <span className="text-gray-400 ml-1">vs last week</span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
