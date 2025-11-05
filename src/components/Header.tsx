import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-bold text-primary">G&A Reformas</h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection("inicio")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Início
          </button>
          <button
            onClick={() => scrollToSection("servicos")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Serviços
          </button>
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Portfólio
          </button>
          <button
            onClick={() => scrollToSection("depoimentos")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Depoimentos
          </button>
          <Button variant="default" size="lg" onClick={() => scrollToSection("contato")}>
            <Phone className="mr-2 h-4 w-4" />
            Fale Conosco
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-foreground hover:text-primary transition-colors font-medium text-left"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-foreground hover:text-primary transition-colors font-medium text-left"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-foreground hover:text-primary transition-colors font-medium text-left"
            >
              Portfólio
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className="text-foreground hover:text-primary transition-colors font-medium text-left"
            >
              Depoimentos
            </button>
            <Button variant="default" size="lg" onClick={() => scrollToSection("contato")} className="w-full">
              <Phone className="mr-2 h-4 w-4" />
              Fale Conosco
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
