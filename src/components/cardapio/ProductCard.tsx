import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/data/mock-data";
import { motion } from "framer-motion";

interface Props {
  product: Product;
  onOpenModal: (product: Product) => void;
  isFavorite?: boolean;
}

const ProductCard = ({ product, onOpenModal, isFavorite = false }: Props) => {
  const [fav, setFav] = useState(isFavorite);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-card rounded-2xl overflow-hidden shadow-md border border-border/50 card-hover relative group"
    >
      {product.maisPedido && (
        <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
          Mais pedido
        </span>
      )}

      <button
        onClick={() => setFav(!fav)}
        aria-label="Favoritar"
        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            fav ? "fill-destructive text-destructive" : "text-muted-foreground"
          }`}
        />
      </button>

      <div
        className="h-40 bg-muted flex items-center justify-center text-6xl cursor-pointer"
        onClick={() => onOpenModal(product)}
      >
        {product.imagem}
      </div>

      <div className="p-4">
        <h3
          className="font-heading font-semibold text-base mb-1 cursor-pointer hover:text-primary transition-colors"
          onClick={() => onOpenModal(product)}
        >
          {product.nome}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.descricao}</p>
        <div className="flex items-center justify-between">
          <span className="font-heading font-bold text-lg text-primary">
            R$ {product.preco.toFixed(2)}
          </span>
          <button
            onClick={() => onOpenModal(product)}
            className="warm-gradient text-primary-foreground p-2 rounded-xl hover:opacity-90 transition-opacity"
            aria-label={`Adicionar ${product.nome}`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
