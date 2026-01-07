import { motion } from "framer-motion";
import { BookOpen, FileText, Headphones, Layers, Download, Award } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "1000+ PLR Products",
    description: "Access our ever-growing library of premium ebooks, guides, and templates.",
    stat: "1000+",
    statLabel: "Products",
  },
  {
    icon: FileText,
    title: "Multiple Formats",
    description: "Get PDF, DOCX, CANVA, and source files for easy customization.",
    stat: "5+",
    statLabel: "Formats",
  },
  {
    icon: Headphones,
    title: "Audio Versions",
    description: "Many products include professional audio narrations and voiceovers.",
    stat: "500+",
    statLabel: "Audiobooks",
  },
  {
    icon: Layers,
    title: "Editable Templates",
    description: "Fully editable Canva and PowerPoint templates for quick branding.",
    stat: "300+",
    statLabel: "Templates",
  },
  {
    icon: Download,
    title: "Instant Access",
    description: "Download immediately after purchase. No waiting, no delays.",
    stat: "24/7",
    statLabel: "Access",
  },
  {
    icon: Award,
    title: "Commercial License",
    description: "Full PLR rights. Rebrand, resell, and keep 100% of the profits.",
    stat: "100%",
    statLabel: "Yours",
  },
];

const MasterLibrary = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            THE MASTER LIBRARY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to{" "}
            <span className="text-gradient">Build & Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive library gives you instant access to premium digital products
            that you can rebrand and resell as your own.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 hover-lift group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-foreground">{feature.stat}</div>
                  <div className="text-xs text-muted-foreground">{feature.statLabel}</div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MasterLibrary;
