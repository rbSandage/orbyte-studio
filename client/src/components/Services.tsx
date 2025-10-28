import { Code, Video, Megaphone } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Build fast, scalable, and beautiful websites that engage users and drive results with cutting-edge technologies.",
      features: [
        "Custom web applications",
        "E-commerce solutions",
        "Progressive web apps",
        "API development & integration"
      ]
    },
    {
      icon: Video,
      title: "Video Editing",
      description: "Professional video production and editing services that tell your story and captivate your audience.",
      features: [
        "Commercial video production",
        "Motion graphics & animation",
        "Color grading & post-production",
        "Social media content"
      ]
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that amplify your brand and deliver measurable growth across all channels.",
      features: [
        "SEO & content marketing",
        "Social media management",
        "PPC advertising campaigns",
        "Analytics & reporting"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions tailored to elevate your brand and achieve your business objectives.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
