import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const PromoBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary text-primary-foreground py-2.5 px-4 text-center text-sm font-medium"
    >
      <div className="flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span>
          <strong>New Year Flash Sale!</strong> Get 60% OFF with code{" "}
          <span className="font-bold bg-white/20 px-2 py-0.5 rounded">NEWYEAR60</span>
        </span>
        <Sparkles className="w-4 h-4" />
      </div>
    </motion.div>
  );
};

export default PromoBanner;
