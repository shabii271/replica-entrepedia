import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Ebooks", "Audiobooks", "Guides", "Templates", "Bundles"];

const products = [
  {
    title: "The Productivity Blueprint",
    category: "Ebooks",
    price: 27,
    originalPrice: 47,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=500&fit=crop",
    rating: 4.9,
    reviews: 156,
    badge: "Bestseller",
  },
  {
    title: "Social Media Mastery",
    category: "Guides",
    price: 37,
    originalPrice: 67,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=500&fit=crop",
    rating: 4.8,
    reviews: 203,
    badge: "Hot",
  },
  {
    title: "Passive Income Secrets",
    category: "Ebooks",
    price: 47,
    originalPrice: 97,
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=500&fit=crop",
    rating: 5.0,
    reviews: 89,
    badge: "New",
  },
  {
    title: "Email Marketing Bundle",
    category: "Bundles",
    price: 67,
    originalPrice: 147,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=500&fit=crop",
    rating: 4.9,
    reviews: 124,
    badge: "Bundle",
  },
  {
    title: "Mindset Audiobook Collection",
    category: "Audiobooks",
    price: 29,
    originalPrice: 59,
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=500&fit=crop",
    rating: 4.7,
    reviews: 67,
    badge: null,
  },
  {
    title: "Canva Template Pack",
    category: "Templates",
    price: 19,
    originalPrice: 39,
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=500&fit=crop",
    rating: 4.8,
    reviews: 231,
    badge: "Popular",
  },
  {
    title: "Affiliate Marketing Guide",
    category: "Guides",
    price: 37,
    originalPrice: 77,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop",
    rating: 4.9,
    reviews: 178,
    badge: null,
  },
  {
    title: "E-commerce Starter Kit",
    category: "Bundles",
    price: 97,
    originalPrice: 197,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=500&fit=crop",
    rating: 5.0,
    reviews: 56,
    badge: "Premium",
  },
];

const ProductGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            EXPLORE LIBRARY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Browse Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Discover our collection of premium digital products
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover-lift group"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-md">
                    {product.badge}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="icon" className="w-8 h-8 rounded-full bg-primary hover:bg-primary/90">
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <span className="text-xs text-primary font-medium">{product.category}</span>
                <h3 className="font-semibold text-foreground mt-1 mb-2 line-clamp-1">
                  {product.title}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">${product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button size="lg" variant="outline" className="border-border hover:bg-muted">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
