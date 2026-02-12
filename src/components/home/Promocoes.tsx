import { motion } from "framer-motion";
import { combos } from "@/data/mock-data";
import { Link } from "react-router-dom";

const Promocoes = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-2xl md:text-3xl font-bold text-center mb-10"
      >
        🔥 Promoções <span className="text-primary">imperdíveis</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {combos.map((combo, i) => (
          <motion.div
            key={combo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-lg card-hover border border-border/50 relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
              PROMO
            </div>
            <div className="text-5xl mb-4">{combo.imagem}</div>
            <h3 className="font-heading font-bold text-lg mb-1">{combo.nome}</h3>
            <p className="text-sm text-muted-foreground mb-3">{combo.descricao}</p>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground line-through">
                R$ {combo.precoOriginal.toFixed(2)}
              </span>
              <span className="text-xl font-bold text-primary">
                R$ {combo.precoPromo.toFixed(2)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          to="/cardapio"
          className="inline-flex items-center gap-2 warm-gradient text-primary-foreground font-semibold px-8 py-3 rounded-2xl hover:opacity-90 transition-opacity"
        >
          Ver cardápio completo
        </Link>
      </div>
    </div>
  </section>
);

export default Promocoes;
