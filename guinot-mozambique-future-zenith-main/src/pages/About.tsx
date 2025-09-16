import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Globe, Heart, Zap } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Award,
      title: "Tradição & Excelência",
      description: "Mais de 30 anos de expertise em tratamentos de beleza premium"
    },
    {
      icon: Globe,
      title: "Reconhecimento Mundial",
      description: "Marca francesa presente em mais de 30 países globalmente"
    },
    {
      icon: Heart,
      title: "Cuidado Personalizado",
      description: "Tratamentos exclusivos adaptados ao seu tipo de pele"
    },
    {
      icon: Zap,
      title: "Tecnologia Avançada",
      description: "Métodos revolucionários baseados na última ciência cutânea"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-luxury-fade-in">
            <Badge variant="outline" className="mb-4 px-6 py-2 text-primary border-primary/20">
              Nossa História
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              A Tradição <span className="text-primary">Guinot</span> em Moçambique
            </h1>
             <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
               Há mais de três décadas, a Guinot revoluciona o mundo da estética com tratamentos 
               exclusivos que combinam tradição francesa e inovação científica.
             </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-luxury-slide-up">
              <h2 className="text-3xl font-serif font-bold mb-6">
                Excelência Francesa em <span className="text-primary">Maputo</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  No coração de Maputo, no prestigioso Baia Mall, oferecemos a experiência completa 
                  da marca Guinot - uma referência mundial em tratamentos de beleza profissionais.
                </p>
                <p>
                  Nossa equipe especializada domina os métodos exclusivos da Guinot, utilizando 
                  produtos de alta performance e tecnologias avançadas para proporcionar 
                  resultados visíveis e duradouros.
                </p>
                <p>
                  Cada tratamento é uma jornada de bem-estar, onde a ciência encontra o luxo 
                  para revelar a sua beleza natural de forma única e personalizada.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-luxury-fade-in">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index} 
                    className="p-6 hover-luxury bg-gradient-card border-0 shadow-card"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-4 p-3 bg-gradient-primary rounded-full">
                          <Icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <h3 className="font-serif font-semibold mb-2 text-lg">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Mission Statement */}
          <div className="text-center max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 bg-gradient-hero border-0 text-center">
              <CardContent className="p-0">
                <blockquote className="text-2xl md:text-3xl font-serif font-medium text-primary-foreground leading-relaxed">
                  "Venha viver um momento único no seu Instituto de Beleza com os métodos 
                  de tratamento exclusivos da Guinot."
                </blockquote>
                <cite className="block mt-6 text-lg text-primary-foreground/80 font-medium">
                  — Guinot Moçambique
                </cite>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;