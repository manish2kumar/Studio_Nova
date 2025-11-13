import { motion } from "framer-motion";

export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.5, delay: 1 }}
      className="flex items-center justify-center h-screen bg-black"
    >
      <div className="text-center">
        <h1 className="text-white">
          <span className="block text-[10rem] font-black leading-none">SN</span>
          <span className="block text-4xl font-normal leading-none">
            Studio Nova
          </span>
        </h1>
      </div>
    </motion.div>
  );
}
