import { useState, useMemo } from "react";
import { X, Minus, Plus } from "lucide-react";
import { Product, Extra } from "@/data/mock-data";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface Props {
  product: Product | null;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: Props) => {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [removidos, setRemovidos] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<Extra[]>([]);
  const [observacao, setObservacao] = useState("");
  const [quantidade, setQuantidade] = useState(1);

  const toggleRemovido = (ing: string) =>
    setRemovidos((prev) =>
      prev.includes(ing) ? prev.filter((r) => r !== ing) : [...prev, ing]
    );

  const toggleExtra = (extra: Extra) =>
    setSelectedExtras((prev) =>
      prev.find((e) => e.nome === extra.nome)
        ? prev.filter((e) => e.nome !== extra.nome)
        : [...prev, extra]
    );

  const precoUnitario = useMemo(() => {
    if (!product) return 0;
    return product.preco + selectedExtras.reduce((s, e) => s + e.preco, 0);
  }, [product, selectedExtras]);

  const precoTotal = precoUnitario * quantidade;

  const handleAdd = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      nome: product.nome,
      precoBase: product.preco,
      quantidade,
      extras: selectedExtras,
      removidos,
      observacao,
      precoTotal,
      imagem: product.imagem,
    });
    toast({
      title: "Item adicionado! 🎉",
      description: `${quantidade}x ${product.nome} adicionado ao carrinho`,
    });
    onClose();
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-card w-full md:max-w-lg md:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-card border-b border-border/50 p-4 flex items-center justify-between z-10">
            <div>
              <h3 className="font-heading font-bold text-lg">{product.nome}</h3>
              <p className="text-sm text-primary font-semibold">R$ {product.preco.toFixed(2)}</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Fechar">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-6">
            {/* Remover ingredientes */}
            {product.ingredientes.length > 0 && (
              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Remover ingredientes</h4>
                <div className="space-y-2">
                  {product.ingredientes.map((ing) => (
                    <label key={ing} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={removidos.includes(ing)}
                        onChange={() => toggleRemovido(ing)}
                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <span className="text-sm">{ing}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Extras */}
            {product.extras.length > 0 && (
              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Adicionar extras</h4>
                <div className="space-y-2">
                  {product.extras.map((extra) => (
                    <label key={extra.nome} className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={!!selectedExtras.find((e) => e.nome === extra.nome)}
                          onChange={() => toggleExtra(extra)}
                          className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm">{extra.nome}</span>
                      </div>
                      <span className="text-sm text-primary font-medium">+R$ {extra.preco.toFixed(2)}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Observações */}
            <div>
              <h4 className="font-heading font-semibold text-sm mb-2">Observações</h4>
              <textarea
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Ex: Bem passado, sem sal..."
                className="w-full p-3 border border-border rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none h-20"
                maxLength={200}
              />
            </div>

            {/* Quantidade */}
            <div className="flex items-center justify-between">
              <span className="font-heading font-semibold text-sm">Quantidade</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                  aria-label="Diminuir"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold w-6 text-center">{quantidade}</span>
                <button
                  onClick={() => setQuantidade(quantidade + 1)}
                  className="w-8 h-8 rounded-full warm-gradient text-primary-foreground flex items-center justify-center hover:opacity-90"
                  aria-label="Aumentar"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-card border-t border-border/50 p-4 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border border-border font-semibold text-sm hover:bg-muted transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleAdd}
              className="flex-[2] py-3 rounded-2xl warm-gradient text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Adicionar R$ {precoTotal.toFixed(2)}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;
