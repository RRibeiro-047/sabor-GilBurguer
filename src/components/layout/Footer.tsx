import { Instagram, MessageCircle, Facebook, CreditCard, Smartphone, QrCode, Banknote } from "lucide-react";
import logo from "@/assets/logo-gilburguer.png";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt="Gil Burguer" className="h-14 w-auto" />
          </div>
          <p className="text-sm text-primary-foreground/60">
            Hambúrgueres artesanais desde 2024. Peça pelo delivery!
          </p>
          <p className="text-sm text-primary-foreground/60 mt-2 font-semibold">
            📞 (47) 99128-4019
          </p>
          <p className="text-sm text-primary-foreground/60">
            @gilburguer
          </p>
        </div>

        {/* Horário */}
        <div>
          <h4 className="font-heading font-semibold mb-3">Horário</h4>
          <p className="text-sm text-primary-foreground/60">Segunda a Domingo</p>
          <p className="text-sm text-primary-foreground/60">18h às 23h</p>
        </div>

        {/* Redes sociais */}
        <div>
          <h4 className="font-heading font-semibold mb-3">Redes Sociais</h4>
          <div className="flex gap-3">
            <a href="https://instagram.com/gilburguer" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary/20 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://wa.me/5547991284019" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary/20 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary/20 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Pagamento */}
        <div>
          <h4 className="font-heading font-semibold mb-3">Formas de Pagamento</h4>
          <div className="flex gap-3 flex-wrap">
            <div className="p-2 rounded-lg bg-primary-foreground/10" title="Crédito">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="p-2 rounded-lg bg-primary-foreground/10" title="Débito">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="p-2 rounded-lg bg-primary-foreground/10" title="Pix">
              <QrCode className="w-5 h-5" />
            </div>
            <div className="p-2 rounded-lg bg-primary-foreground/10" title="Dinheiro">
              <Banknote className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-primary-foreground/40">
          © 2025 Gil Burguer. Todos os direitos reservados.
        </p>
        <div className="flex gap-4 text-xs text-primary-foreground/40">
          <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
          <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
