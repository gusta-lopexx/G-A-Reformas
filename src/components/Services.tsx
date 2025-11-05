import { Home, Building2, Paintbrush, Wrench, Hammer, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Reformas Residenciais",
    description:
      "Transformamos sua casa em um lar dos sonhos com qualidade e acabamento impecável.",
  },
  {
    icon: Building2,
    title: "Reformas Comerciais",
    description:
      "Ambientes corporativos modernos e funcionais para o seu negócio crescer.",
  },
  {
    icon: Paintbrush,
    title: "Pintura e Acabamento",
    description:
      "Serviços de pintura profissional com acabamento perfeito em todos os detalhes.",
  },

  {
    icon: Hammer,
    title: "Construção Civil",
    description:
      "Projetos de construção completos desde a fundação até o acabamento final.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos soluções completas para todas as suas necessidades de
            reforma e construção
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-border bg-card"
              >
                <CardContent className="p-8">
                  <div className="mb-6 inline-flex p-4 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
