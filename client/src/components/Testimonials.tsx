import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Orbyte Studio transformed our online presence completely. The website they built not only looks stunning but has increased our conversions by 150%. Their team is professional, creative, and a pleasure to work with.",
      author: "Sarah Johnson",
      role: "CEO, Fashion Retail Co.",
      initials: "SJ"
    },
    {
      quote: "The video campaign they produced exceeded all our expectations. The storytelling, production quality, and attention to detail were exceptional. We've seen tremendous engagement across all our social platforms.",
      author: "Michael Chen",
      role: "Marketing Director, Tech Startup Inc.",
      initials: "MC"
    },
    {
      quote: "Working with Orbyte Studio on our digital marketing strategy has been game-changing. Their data-driven approach and creative campaigns have tripled our online engagement in just six months.",
      author: "Emily Rodriguez",
      role: "Founder, Lifestyle Brand",
      initials: "ER"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Client Testimonials
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <Card className="p-8 h-full flex flex-col">
                <Quote className="h-10 w-10 text-primary mb-6" />
                <p className="text-foreground/90 leading-relaxed mb-6 flex-grow italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
