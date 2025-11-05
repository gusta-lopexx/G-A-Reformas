import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 z-10" />
        <img
          src={heroImage}
          alt="Reforma moderna e elegante"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transformando Espaços com Qualidade e Excelência
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Mais de 10 anos de experiência em reformas residenciais e comerciais. 
            Realizamos o projeto dos seus sonhos com profissionalismo e pontualidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              size="lg"
              variant="secondary"
              onClick={scrollToContact}
              className="text-lg px-8 py-6 h-auto"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById("portfolio");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              Ver Projetos
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-accent h-6 w-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Garantia de Qualidade</h3>
                <p className="text-white/80 text-sm">Materiais premium e mão de obra especializada</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-accent h-6 w-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Prazo Garantido</h3>
                <p className="text-white/80 text-sm">Cumprimento rigoroso dos prazos acordados</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-accent h-6 w-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Atendimento Personalizado</h3>
                <p className="text-white/80 text-sm">Acompanhamento completo do início ao fim</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
