import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { Award, Users, Briefcase, Clock } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: Briefcase,
      value: 150,
      suffix: "+",
      label: "Projects Completed",
      color: "text-primary"
    },
    {
      icon: Users,
      value: 80,
      suffix: "+",
      label: "Happy Clients",
      color: "text-chart-2"
    },
    {
      icon: Clock,
      value: 5,
      suffix: "",
      label: "Years Experience",
      color: "text-chart-3"
    },
    {
      icon: Award,
      value: 12,
      suffix: "",
      label: "Industry Awards",
      color: "text-chart-4"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#62419b] to-[#194e93] dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
              className="text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid={`stat-${index}`}
            >
              <div className={`inline-flex p-4 rounded-full ${stat.color} bg-gray-100 dark:bg-gray-700 mb-6`}>
                <stat.icon className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <div className="text-4xl lg:text-5xl font-heading font-bold mb-3 text-gray-900 dark:text-white">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600 dark:text-gray-300 font-medium text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
