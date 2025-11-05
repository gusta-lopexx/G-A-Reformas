import kitchenImage from "@/assets/project-kitchen.jpg";
import bathroomImage from "@/assets/project-bathroom.jpg";
import livingImage from "@/assets/project-living.jpg";

const projects = [
  {
    image: kitchenImage,
    title: "Cozinha Moderna",
    category: "Reforma Residencial",
    description: "Cozinha planejada com acabamento premium e design contemporâneo",
  },
  {
    image: bathroomImage,
    title: "Banheiro Elegante",
    category: "Reforma Residencial",
    description: "Banheiro completo com revestimentos de alta qualidade",
  },
  {
    image: livingImage,
    title: "Sala de Estar",
    category: "Modernização",
    description: "Ambiente integrado com design clean e funcional",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Projetos Realizados
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos projetos que transformamos em realidade com excelência e dedicação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-sm font-semibold text-accent mb-2">{project.category}</p>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/90">{project.description}</p>
                </div>
              </div>
              <div className="p-6 bg-card">
                <p className="text-sm font-semibold text-accent mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
