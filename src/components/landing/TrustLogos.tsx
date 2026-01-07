import { motion } from "framer-motion";

const brands = [
  "Forbes",
  "Entrepreneur",
  "Business Insider",
  "TechCrunch",
  "The Hustle",
  "Inc.",
];

const TrustLogos = () => {
  return (
    <section className="py-12 border-y border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
          Trusted by entrepreneurs featured in
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-2xl md:text-3xl font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TrustLogos;
