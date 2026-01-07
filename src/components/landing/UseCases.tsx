import { motion } from "framer-motion";
import { 
  ShoppingCart, 
  Mail, 
  Gift, 
  Users, 
  Megaphone, 
  BookOpen,
  Palette,
  TrendingUp,
  Target,
  Briefcase
} from "lucide-react";

const useCases = [
  { icon: ShoppingCart, title: "Sell on Your Store", color: "bg-blue-500/10 text-blue-400" },
  { icon: Mail, title: "Lead Magnets", color: "bg-green-500/10 text-green-400" },
  { icon: Gift, title: "Bonuses & Freebies", color: "bg-purple-500/10 text-purple-400" },
  { icon: Users, title: "Course Content", color: "bg-orange-500/10 text-orange-400" },
  { icon: Megaphone, title: "Social Media", color: "bg-pink-500/10 text-pink-400" },
  { icon: BookOpen, title: "Blog Content", color: "bg-cyan-500/10 text-cyan-400" },
  { icon: Palette, title: "Rebrand & Resell", color: "bg-yellow-500/10 text-yellow-400" },
  { icon: TrendingUp, title: "Affiliate Marketing", color: "bg-red-500/10 text-red-400" },
  { icon: Target, title: "Email Campaigns", color: "bg-indigo-500/10 text-indigo-400" },
  { icon: Briefcase, title: "Client Deliverables", color: "bg-emerald-500/10 text-emerald-400" },
];

const UseCases = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Unlimited <span className="text-gradient">Options</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Use our products in countless ways to grow your business
          </p>
        </motion.div>

        {/* Scrolling cards */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="flex animate-marquee-reverse">
            {[...useCases, ...useCases].map((useCase, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 mx-3"
              >
                <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-4 hover-lift cursor-pointer">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${useCase.color}`}>
                    <useCase.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-foreground whitespace-nowrap">
                    {useCase.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
