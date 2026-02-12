import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import heroBurger from "@/assets/hero-burger.jpg";

const HeroSection = () => {
  const [cep, setCep] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkCep = () => {
    if (cep.replace(/\D/g, "").startsWith("12")) {
      setResult("✅ Boa notícia! Entregamos na sua região. Tempo estimado: 35-50 min");
    } else if (cep.length >= 5) {
      setResult("😔 Ainda não entregamos nessa região. Mas estamos expandindo!");
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBurger})` }}
      />
      <div className="absolute inset-0 dark-overlay" />

      <div className="relative container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Gil Burguer — hambúrguer artesanal{" "}
            <span className="warm-gradient-text">desde 2024</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            Delivery rápido! Peça pelo WhatsApp (47) 99128-4019
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Digite seu CEP"
                value={cep}
                onChange={(e) => {
                  setCep(e.target.value);
                  setResult(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && checkCep()}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="CEP"
              />
            </div>
            <button
              onClick={checkCep}
              className="warm-gradient text-white font-semibold px-6 py-3 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity animate-pulse-warm"
            >
              Verificar <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {result && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm text-white/90 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl"
            >
              {result}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
