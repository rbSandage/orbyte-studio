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
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
              data-testid={`stat-${index}`}
            >
              <div className={`inline-flex p-4 rounded-xl bg-background mb-4 ${stat.color}`}>
                <stat.icon className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <div className="text-4xl lg:text-5xl font-heading font-bold mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
