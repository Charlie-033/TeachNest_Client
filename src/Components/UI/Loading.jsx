import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-primary">
      <motion.div
        className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <p className="mt-6 text-lg font-semibold animate-pulse">Loading, please wait...</p>
    </div>
  );
};

export default Loading;
