import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTASection = () => (
  <section className="py-20">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="warm-gradient rounded-3xl p-10 md:p-16 text-center"
      >
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
          Quer matar a fome agora? 🍔
        </h2>
        <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
          Peça pelo nosso cardápio e receba em casa com rapidez e qualidade.
        </p>
        <Link
          to="/cardapio"
          className="inline-flex items-center gap-2 bg-white text-foreground font-heading font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-colors text-lg"
        >
          Fazer pedido <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
