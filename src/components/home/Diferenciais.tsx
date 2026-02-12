import { motion } from "framer-motion";
import { Leaf, Truck, ShieldCheck, CreditCard } from "lucide-react";

const items = [
  { icon: Leaf, titulo: "Ingredientes Frescos", desc: "Selecionamos os melhores ingredientes todos os dias" },
  { icon: Truck, titulo: "Entrega Grátis", desc: "Frete grátis para pedidos acima de R$50" },
  { icon: ShieldCheck, titulo: "Selo de Qualidade", desc: "Higiene e qualidade garantidas em cada pedido" },
  { icon: CreditCard, titulo: "Pagamento Online", desc: "Pague com segurança pelo app, sem complicação" },
];

const Diferenciais = () => (
  <section className="py-16 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.titulo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-5 text-center card-hover shadow-sm"
          >
            <div className="w-12 h-12 rounded-full warm-gradient flex items-center justify-center mx-auto mb-3">
              <item.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-semibold text-sm md:text-base mb-1">{item.titulo}</h3>
            <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Diferenciais;
