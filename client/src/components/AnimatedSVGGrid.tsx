import { motion } from "framer-motion";
import { Code, Video, Megaphone, Sparkles, Zap, Globe } from "lucide-react";

export default function AnimatedSVGGrid() {
  const icons = [
    { Icon: Code, delay: 0, color: "text-primary" },
    { Icon: Video, delay: 0.2, color: "text-chart-2" },
    { Icon: Megaphone, delay: 0.4, color: "text-chart-3" },
    { Icon: Sparkles, delay: 0.1, color: "text-chart-4" },
    { Icon: Zap, delay: 0.3, color: "text-primary" },
    { Icon: Globe, delay: 0.5, color: "text-chart-2" },
  ];

  return (
    <div className="grid grid-cols-3 gap-6 lg:gap-8">
      {icons.map(({ Icon, delay, color }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { delay, duration: 0.6 }
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`flex items-center justify-center p-6 lg:p-8 rounded-2xl bg-card border-2 border-card-border ${color}`}
        >
          <Icon className="h-12 w-12 lg:h-16 lg:w-16" strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}
