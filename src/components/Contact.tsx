import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/5547991912757?text=Olá, gostaria de solicitar um orçamento!",
      "_blank"
    );
  };

  const handleCall = () => {
    window.location.href = "tel:+5547991912757";
  };

  return (
    <section id="contato" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Entre em Contato
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para transformar seu projeto em realidade. Fale
            conosco!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2 text-lg">
                      Telefone
                    </h3>
                    <p className="text-muted-foreground">
                      Gustavo - (47) 9 9191- 2757
                    </p>
                    <p className="text-muted-foreground">
                      Agnaldo - (47) 9 9241- 2603
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2 text-lg">
                      E-mail
                    </h3>
                    <p className="text-muted-foreground">
                      gareformasbq@gmail.com.br
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Respondemos em até 24h
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2 text-lg">
                      Endereço
                    </h3>
                    <p className="text-muted-foreground">Brusque - SC</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Atendemos toda a região do Vale do Itajaí
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col justify-center">
            <Card className="border-primary/20 bg-gradient-to-br from-primary to-primary/80 text-white">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-6">
                  Solicite um Orçamento Gratuito
                </h3>
                <p className="text-lg mb-8 text-white/90 leading-relaxed">
                  Nossa equipe está pronta para atender você e transformar seu
                  projeto em realidade. Entre em contato agora mesmo!
                </p>
                <div className="space-y-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full text-lg py-6 h-auto"
                    onClick={handleWhatsApp}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    WhatsApp
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full text-lg py-6 h-auto bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
                    onClick={handleCall}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Ligar Agora
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
