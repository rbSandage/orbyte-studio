import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ProjectCard from "./ProjectCard";
import projectImage1 from "@assets/generated_images/E-commerce_website_showcase_project_b6a42ade.png";
import projectImage2 from "@assets/generated_images/Video_production_project_showcase_db726d0f.png";
import projectImage3 from "@assets/generated_images/Digital_marketing_campaign_showcase_a431e927.png";
import projectImage4 from "@assets/generated_images/Mobile_app_development_project_23f9aab5.png";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Marketing", "Development", "Video"];

  const projects = [
    {
      image: projectImage1,
      title: "E-Commerce Platform",
      client: "Fashion Retail Co.",
      category: "Development",
      tags: ["Web Dev", "E-commerce", "React"]
    },
    {
      image: projectImage2,
      title: "Brand Video Campaign",
      client: "Tech Startup Inc.",
      category: "Video",
      tags: ["Video Production", "Motion Graphics"]
    },
    {
      image: projectImage3,
      title: "Social Media Strategy",
      client: "Lifestyle Brand",
      category: "Marketing",
      tags: ["Social Media", "Analytics", "SEO"]
    },
    {
      image: projectImage4,
      title: "Mobile App Development",
      client: "FinTech Solutions",
      category: "Development",
      tags: ["Mobile", "React Native", "UI/UX"]
    }
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Our Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of successful projects across web development, video production, and digital marketing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              data-testid={`button-filter-${filter.toLowerCase()}`}
            >
              {filter}
            </Button>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
