import { motion } from "framer-motion";

const steps = [
  { emoji: "📋", titulo: "Escolha seu lanche", desc: "Navegue pelo nosso cardápio e encontre seu favorito" },
  { emoji: "✨", titulo: "Personalize", desc: "Adicione extras, remova ingredientes, do seu jeito" },
  { emoji: "📍", titulo: "Confirme o endereço", desc: "Informe onde quer receber seu pedido" },
  { emoji: "🎉", titulo: "Pague e receba", desc: "Escolha a forma de pagamento e aguarde a entrega" },
];

const ComoFunciona = () => (
  <section id="como-funciona" className="py-16 bg-secondary">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-2xl md:text-3xl font-bold text-center mb-10"
      >
        Como <span className="text-primary">funciona?</span>
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.titulo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center"
          >
            <div className="text-5xl mb-3">{step.emoji}</div>
            <div className="w-8 h-8 rounded-full warm-gradient text-primary-foreground font-bold text-sm flex items-center justify-center mx-auto mb-2">
              {i + 1}
            </div>
            <h3 className="font-heading font-semibold text-sm md:text-base mb-1">{step.titulo}</h3>
            <p className="text-xs md:text-sm text-muted-foreground">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ComoFunciona;
