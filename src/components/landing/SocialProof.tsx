import { motion } from "framer-motion";
import { Star } from "lucide-react";

const ratings = [
  {
    platform: "Trustpilot",
    rating: 4.9,
    reviews: "500+",
    color: "bg-green-500",
  },
  {
    platform: "Facebook",
    rating: 4.8,
    reviews: "300+",
    color: "bg-blue-600",
  },
  {
    platform: "Google",
    rating: 4.9,
    reviews: "400+",
    color: "bg-yellow-500",
  },
];

const SocialProof = () => {
  return (
    <section className="py-12 border-y border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {ratings.map((item, index) => (
            <motion.div
              key={item.platform}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 bg-card border border-border rounded-xl px-6 py-4"
            >
              <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-sm">
                  {item.platform.charAt(0)}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  ))}
                  <span className="text-sm font-bold text-foreground ml-1">{item.rating}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.reviews} reviews on {item.platform}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
