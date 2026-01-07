import { motion } from "framer-motion";
import { Download, FileText, Headphones, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const resources = [
  {
    title: "Social Media Starter Kit",
    description: "50+ ready-to-use templates for Instagram, Facebook, and Pinterest.",
    icon: FileText,
    format: "PDF + Canva",
    downloads: "2.5k+",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop",
  },
  {
    title: "Email Marketing Guide",
    description: "Learn how to build and monetize your email list from scratch.",
    icon: BookOpen,
    format: "PDF + Audio",
    downloads: "1.8k+",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop",
  },
  {
    title: "Productivity Planner",
    description: "Daily, weekly, and monthly planning templates for entrepreneurs.",
    icon: FileText,
    format: "PDF + Canva",
    downloads: "3.2k+",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop",
  },
  {
    title: "Mindset Audiobook",
    description: "1-hour audio guide on developing an entrepreneurial mindset.",
    icon: Headphones,
    format: "MP3",
    downloads: "1.2k+",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop",
  },
];

const FreeResources = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            FREE DOWNLOADS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Free <span className="text-gradient">Resources</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Get started with these free samples from our library
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden hover-lift group"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground text-xs font-semibold px-2 py-1 rounded-md">
                  FREE
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <resource.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">{resource.format}</span>
                </div>

                <h3 className="font-semibold text-foreground mb-2">{resource.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {resource.downloads} downloads
                  </span>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Download className="w-4 h-4 mr-1" />
                    Get Free
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreeResources;
