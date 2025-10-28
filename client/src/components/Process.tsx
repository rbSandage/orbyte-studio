import { motion } from "framer-motion";
import { Lightbulb, Palette, Rocket, TrendingUp } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: Lightbulb,
      number: "01",
      title: "Discovery",
      description: "We dive deep into your brand, goals, and target audience to create a strategic foundation."
    },
    {
      icon: Palette,
      number: "02",
      title: "Design & Development",
      description: "Our team crafts beautiful, functional solutions tailored to your unique requirements."
    },
    {
      icon: Rocket,
      number: "03",
      title: "Launch",
      description: "We ensure a seamless launch with rigorous testing and optimization for peak performance."
    },
    {
      icon: TrendingUp,
      number: "04",
      title: "Growth",
      description: "Continuous monitoring, analytics, and improvements to drive sustained growth and success."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Our Process
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A proven methodology that transforms ideas into impactful digital experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="relative"
            >
              <div className="text-7xl font-heading font-bold text-primary/10 mb-4">
                {step.number}
              </div>
              <div className="mb-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary">
                  <step.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
