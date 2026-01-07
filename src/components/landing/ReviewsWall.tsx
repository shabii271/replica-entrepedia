import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Jennifer Lee",
    role: "Blogger",
    location: "Australia",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    content: "The variety is incredible! I found exactly what I needed for my niche. Customer support is also fantastic.",
    rating: 5,
  },
  {
    name: "Robert Chen",
    role: "Coach",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
    content: "High-quality content that my clients love. The templates are professionally designed and easy to customize.",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Freelancer",
    location: "Mexico",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face",
    content: "I've tried other PLR sites, but Entrepedia stands out. The products are current and relevant.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Agency Owner",
    location: "USA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    content: "Perfect for scaling our content offerings. We use these for client deliverables all the time.",
    rating: 5,
  },
  {
    name: "Anna Kowalski",
    role: "Course Creator",
    location: "Poland",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    content: "The audiobook versions are a huge bonus! My students appreciate the additional learning format.",
    rating: 5,
  },
  {
    name: "Tom Anderson",
    role: "Marketer",
    location: "UK",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "Incredible value for money. The lifetime access means I keep getting new products every month.",
    rating: 5,
  },
];

const ReviewsWall = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What People Are <span className="text-gradient">Saying</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Real reviews from real customers around the world
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover-lift"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              <p className="text-foreground mb-6 leading-relaxed">
                "{review.content}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{review.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {review.role} • {review.location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsWall;
