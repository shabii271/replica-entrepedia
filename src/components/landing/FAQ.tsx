import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is PLR and how can I use these products?",
    answer: "PLR (Private Label Rights) means you can rebrand, modify, and resell these products as your own. You can use them as lead magnets, sell them on your website, include them as bonuses, create courses, and much more. You keep 100% of the profits!",
  },
  {
    question: "Do I get lifetime access to the library?",
    answer: "Yes! Once you purchase a membership, you get lifetime access to all current products plus any new products we add. We add new products every month, so your library keeps growing.",
  },
  {
    question: "Can I edit and customize the products?",
    answer: "Absolutely! All products come with editable source files (DOCX, Canva templates, etc.) so you can fully customize them with your branding, colors, and content modifications.",
  },
  {
    question: "What formats are the products available in?",
    answer: "Our products come in multiple formats including PDF, DOCX, EPUB, Canva templates, and many include audio versions (MP3). The specific formats vary by product but are clearly listed on each product page.",
  },
  {
    question: "Is there a money-back guarantee?",
    answer: "Yes, we offer a 30-day money-back guarantee. If you're not completely satisfied with your purchase, contact our support team within 30 days for a full refund.",
  },
  {
    question: "How often do you add new products?",
    answer: "We add new products to the library every month. As a member, you get automatic access to all new products at no additional cost. We also update existing products based on feedback.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our products and services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-card hover:bg-muted/50 transition-colors"
              >
                <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5 bg-card"
                >
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
