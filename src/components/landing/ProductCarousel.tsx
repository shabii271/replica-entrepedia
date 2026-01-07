import { motion } from "framer-motion";

const products = [
  { title: "Social Media Marketing", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=300&h=400&fit=crop" },
  { title: "Passive Income Guide", image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=300&h=400&fit=crop" },
  { title: "Digital Marketing 101", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=400&fit=crop" },
  { title: "Email Marketing Secrets", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&h=400&fit=crop" },
  { title: "Affiliate Marketing", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop" },
  { title: "E-commerce Mastery", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=400&fit=crop" },
  { title: "Crypto Investing", image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=300&h=400&fit=crop" },
  { title: "Real Estate Guide", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=400&fit=crop" },
];

const ProductCarousel = () => {
  return (
    <section className="py-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Scrolling container */}
        <div className="flex animate-marquee">
          {[...products, ...products].map((product, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 mx-3 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover-lift">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white text-sm font-semibold truncate">{product.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProductCarousel;
