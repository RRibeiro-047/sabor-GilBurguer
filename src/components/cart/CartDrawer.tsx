import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, taxaEntrega, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <h2 className="font-heading font-bold text-lg">Seu carrinho</h2>
              <button onClick={closeCart} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Fechar">
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
                <p className="text-muted-foreground font-medium">Seu carrinho está vazio</p>
                <Link
                  to="/cardapio"
                  onClick={closeCart}
                  className="warm-gradient text-primary-foreground font-semibold px-6 py-3 rounded-2xl text-sm hover:opacity-90"
                >
                  Ver cardápio
                </Link>
              </div>
            ) : (
              <>
                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 bg-secondary rounded-xl p-3">
                      <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center text-2xl flex-shrink-0">
                        {item.imagem}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading font-semibold text-sm truncate">{item.nome}</h4>
                        {(item.removidos.length > 0 || item.extras.length > 0) && (
                          <p className="text-xs text-muted-foreground truncate">
                            {item.removidos.length > 0 && `Sem ${item.removidos.join(", ")}`}
                            {item.removidos.length > 0 && item.extras.length > 0 && " · "}
                            {item.extras.length > 0 && `+${item.extras.map((e) => e.nome).join(", ")}`}
                          </p>
                        )}
                        <p className="text-sm font-bold text-primary mt-1">R$ {item.precoTotal.toFixed(2)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantidade - 1)}
                            className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted text-xs"
                            aria-label="Diminuir"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantidade}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantidade + 1)}
                            className="w-6 h-6 rounded-full warm-gradient text-primary-foreground flex items-center justify-center text-xs"
                            aria-label="Aumentar"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto p-1 text-muted-foreground hover:text-destructive transition-colors"
                            aria-label="Remover"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-border/50 p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxa de entrega</span>
                    <span className="font-medium">
                      {taxaEntrega === 0 ? (
                        <span className="text-success">Grátis</span>
                      ) : (
                        `R$ ${taxaEntrega.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-heading font-bold text-lg border-t border-border/50 pt-3">
                    <span>Total</span>
                    <span className="text-primary">R$ {total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={closeCart}
                    className="w-full py-3 rounded-2xl border border-border font-semibold text-sm hover:bg-muted transition-colors"
                  >
                    Continuar comprando
                  </button>
                  <button className="w-full py-3 rounded-2xl warm-gradient text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    Ir para checkout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
