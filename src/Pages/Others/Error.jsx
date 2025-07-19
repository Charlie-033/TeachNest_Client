import { Link } from "react-router";
import { motion } from "framer-motion";
import { Ghost } from "lucide-react"; 

const Error = () => {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-4"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [0, -10, 10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <Ghost size={80} className="text-purple-500" />
      </motion.div>

      <h1 className="text-6xl font-extrabold text-purple-700 mt-4">404</h1>
      <p className="text-xl mt-2 text-gray-600">
        👻 Boo! The page you’re looking for doesn’t exist.
      </p>
      <p className="mt-1 text-gray-500">It might have been moved or deleted.</p>

      <Link to="/" className="btn btn-accent mt-6">
        🏠 Back to Home
      </Link>
    </motion.div>
  );
};

export default Error;
