import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { depoimentos } from "@/data/mock-data";

const Depoimentos = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-2xl md:text-3xl font-bold text-center mb-10"
      >
        O que nossos clientes <span className="text-primary">dizem</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {depoimentos.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-md border border-border/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full warm-gradient flex items-center justify-center text-primary-foreground font-bold text-sm">
                {d.avatar}
              </div>
              <div>
                <p className="font-heading font-semibold text-sm">{d.nome}</p>
                <div className="flex gap-0.5">
                  {Array.from({ length: d.estrelas }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">"{d.comentario}"</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Depoimentos;
