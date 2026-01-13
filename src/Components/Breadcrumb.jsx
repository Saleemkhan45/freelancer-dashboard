import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export function Breadcrumb() {
  const { pathname } = useLocation();
  const path = pathname.split("/").filter(Boolean);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 6 }}
        transition={{ duration: 0.25 }}
        className="text-xs text-gray-400 mb-1 tracking-wide"
      >
        <span className="text-gray-500">Dashboard</span>
        {path.map((p, i) => (
          <span key={i} className="text-gray-400">
            {" "} / <span className="capitalize">{p}</span>
          </span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
