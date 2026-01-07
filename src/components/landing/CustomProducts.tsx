import { motion } from "framer-motion";
import { Search, FileText, Sparkles, Edit, Layout, Palette, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: Search, label: "Research" },
  { icon: FileText, label: "Writing" },
  { icon: Sparkles, label: "AI Enhancement" },
  { icon: Edit, label: "Editing" },
  { icon: Layout, label: "Layout" },
  { icon: Palette, label: "Design" },
];

const features = [
  "Print Ready PDF",
  "EPUB Format",
  "Editable DOCX",
  "Full Ownership",
  "Commercial License",
  "Unlimited Revisions",
];

const stats = [
  { value: "300+", label: "Books Created" },
  { value: "90+", label: "Happy Clients" },
  { value: "100%", label: "Satisfaction" },
];

const CustomProducts = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              CUSTOM SERVICES
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Need a <span className="text-gradient">Custom</span> Digital Product?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team of expert writers and designers can create custom ebooks, 
              guides, and digital products tailored specifically for your brand and audience.
            </p>

            {/* Process Steps */}
            <div className="flex flex-wrap gap-3 mb-8">
              {steps.map((step, index) => (
                <div key={step.label} className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{step.label}</span>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-muted-foreground mx-1" />
                  )}
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
            >
              Get a Custom Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>

          {/* Right - Stats & Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-8">
              <div className="aspect-video bg-muted rounded-xl mb-8 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&h=400&fit=crop"
                  alt="Custom ebook creation"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              Starting at $299
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomProducts;
