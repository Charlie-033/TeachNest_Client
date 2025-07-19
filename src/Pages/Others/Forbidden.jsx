import { Link } from "react-router";
import { motion } from "framer-motion";
import { LockKeyhole } from "lucide-react";

const Forbidden = () => {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-4"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <LockKeyhole size={80} className="text-red-500" />
      </motion.div>

      <h1 className="text-6xl font-extrabold text-red-600 mt-4">403</h1>
      <p className="text-xl mt-2 text-gray-600">
        🔒 Oops! You’re not allowed to access this page.
      </p>
      <p className="mt-1 text-gray-500">
        Please contact an admin if you think this is a mistake.
      </p>

      <Link to="/" className="btn btn-primary mt-6">
        🔙 Go Back Home
      </Link>
    </motion.div>
  );
};

export default Forbidden;
