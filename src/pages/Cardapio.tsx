import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { produtos, categorias, Product } from "@/data/mock-data";
import ProductCard from "@/components/cardapio/ProductCard";
import ProductModal from "@/components/cardapio/ProductModal";
import { motion } from "framer-motion";

type SortType = "popular" | "menor" | "maior";

const Cardapio = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<SortType>("popular");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let result = produtos;
    if (activeCategory) result = result.filter((p) => p.categoria === activeCategory);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.nome.toLowerCase().includes(q) || p.descricao.toLowerCase().includes(q)
      );
    }
    if (sort === "menor") result = [...result].sort((a, b) => a.preco - b.preco);
    else if (sort === "maior") result = [...result].sort((a, b) => b.preco - a.preco);
    else result = [...result].sort((a, b) => (b.maisPedido ? 1 : 0) - (a.maisPedido ? 1 : 0));
    return result;
  }, [search, activeCategory, sort]);

  return (
    <div className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">
            Nosso <span className="text-primary">Cardápio</span>
          </h1>
          <p className="text-muted-foreground">Escolha seu favorito e personalize do seu jeito</p>
        </motion.div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar no cardápio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Buscar"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="py-3 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Ordenar"
            >
              <option value="popular">Mais pedidos</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Categories sidebar desktop */}
          <aside className="hidden md:block w-48 flex-shrink-0">
            <div className="sticky top-24 space-y-1">
              <button
                onClick={() => setActiveCategory(null)}
                className={`w-full text-left text-sm px-4 py-2.5 rounded-xl transition-colors ${
                  !activeCategory ? "warm-gradient text-primary-foreground font-semibold" : "hover:bg-muted text-foreground/70"
                }`}
              >
                Todos
              </button>
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full text-left text-sm px-4 py-2.5 rounded-xl transition-colors ${
                    activeCategory === cat.id
                      ? "warm-gradient text-primary-foreground font-semibold"
                      : "hover:bg-muted text-foreground/70"
                  }`}
                >
                  {cat.nome}
                </button>
              ))}
            </div>
          </aside>

          {/* Categories mobile */}
          <div className="md:hidden flex gap-2 overflow-x-auto pb-3 -mt-2 mb-2 scrollbar-none absolute left-0 right-0 px-4"
               style={{ position: "relative" }}>
            {/* Rendered inside main flow */}
          </div>

          {/* Products grid */}
          <div className="flex-1">
            {/* Mobile category pills */}
            <div className="md:hidden flex gap-2 overflow-x-auto pb-4 scrollbar-none -mx-1 px-1">
              <button
                onClick={() => setActiveCategory(null)}
                className={`whitespace-nowrap text-sm px-4 py-2 rounded-full transition-colors flex-shrink-0 ${
                  !activeCategory ? "warm-gradient text-primary-foreground font-semibold" : "bg-muted text-foreground/70"
                }`}
              >
                Todos
              </button>
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`whitespace-nowrap text-sm px-4 py-2 rounded-full transition-colors flex-shrink-0 ${
                    activeCategory === cat.id
                      ? "warm-gradient text-primary-foreground font-semibold"
                      : "bg-muted text-foreground/70"
                  }`}
                >
                  {cat.nome}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <p className="text-lg">Nenhum produto encontrado 😔</p>
                <p className="text-sm mt-1">Tente buscar por outro termo</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenModal={setSelectedProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default Cardapio;
