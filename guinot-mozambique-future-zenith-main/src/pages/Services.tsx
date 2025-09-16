import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sparkles, 
  Heart, 
  Clock, 
  Star,
  User,
  Waves
} from 'lucide-react';
import facialImage from '@/assets/treatment-facial.jpg';
import bodyImage from '@/assets/treatment-body.jpg';
import epilationImage from '@/assets/treatment-epilation.jpg';

const Services = () => {
  const [activeTab, setActiveTab] = useState('facial');

  const services = {
    facial: {
      title: "Tratamentos de Rosto",
      subtitle: "Cuidados Faciais Exclusivos",
      description: "Os tratamentos exclusivos da Guinot são adaptados a cada tipo de pele e embelezam o seu rosto. Utilizamos os últimos avanços da ciência e descobertas em biologia cutânea.",
      image: facialImage,
      treatments: [
        {
          name: "Age Summum",
          description: "Tratamento para os sinais da idade",
          duration: "60 min",
          category: "Anti-Aging",
          features: ["Lifting natural", "Hidratação profunda", "Regeneração celular"]
        },
        {
          name: "Lift Summum",
          description: "Tratamento firmeza lifting antienvelhecimento",
          duration: "75 min",
          category: "Lifting",
          features: ["Efeito tensor", "Redução de rugas", "Firmeza instantânea"]
        },
        {
          name: "Détoxygène",
          description: "Tratamento détox reoxigenante",
          duration: "50 min",
          category: "Purificação",
          features: ["Oxigenação", "Detoxificação", "Revitalização"]
        },
        {
          name: "Eye Lift",
          description: "Tratamento lifting para os olhos",
          duration: "30 min",
          category: "Contorno dos Olhos",
          features: ["Lifting ocular", "Reduz olheiras", "Efeito drenante"]
        },
        {
          name: "Hydraclean",
          description: "Tratamento de limpeza profunda hidratante",
          duration: "45 min",
          category: "Hidratação",
          features: ["Limpeza profunda", "Hidratação intensa", "Pele radiante"]
        }
      ]
    },
    body: {
      title: "Tratamentos de Corpo",
      subtitle: "Modelação & Bem-Estar Corporal",
      description: "Graças aos métodos revolucionários da Guinot, obtenha resultados visíveis e mensuráveis logo nas primeiras sessões. Tratamentos que combinam tecnologia física com ingredientes ativos poderosos.",
      image: bodyImage,
      treatments: [
        {
          name: "Slim Logic",
          description: "Tratamento antigordura à prova de água com massagem",
          duration: "90 min",
          category: "Emagrecimento",
          features: ["Queima de gordura", "Massagem modeladora", "Resultados visíveis"]
        },
        {
          name: "Mirific Relax",
          description: "Tratamento Relaxante com 4 Óleos Essenciais",
          duration: "60 min",
          category: "Relaxamento",
          features: ["Relaxamento profundo", "Óleos essenciais", "Anti-stress"]
        },
        {
          name: "Mirific Douceur",
          description: "Tratamento Suavizante com 4 Óleos Essenciais",
          duration: "60 min",
          category: "Suavização",
          features: ["Pele sedosa", "Hidratação", "Sensação de bem-estar"]
        },
        {
          name: "Mirific Bronze",
          description: "Tratamento autobronzeador com esfoliação preparatória",
          duration: "75 min",
          category: "Bronzeado",
          features: ["Bronzeado natural", "Esfoliação", "Cor uniforme"]
        }
      ]
    },
    epilation: {
      title: "Epilação Profissional",
      subtitle: "Métodos Exclusivos Guinot",
      description: "Praticamos os métodos de epilação Stick'Hair® e Epil Confort, surpreendentemente eficazes e praticados sem resina, reduzindo o risco alérgico.",
      image: epilationImage,
      treatments: [
        {
          name: "Stick'Hair®",
          description: "Método exclusivo de epilação sem resina",
          duration: "30-60 min",
          category: "Epilação",
          features: ["Sem resina", "Menos dor", "Pele protegida"]
        },
        {
          name: "Epil Confort",
          description: "Epilação confortável para peles sensíveis",
          duration: "45-90 min",
          category: "Peles Sensíveis",
          features: ["Extra conforto", "Peles delicadas", "Resultado duradouro"]
        },
        {
          name: "Foot Peeling",
          description: "Tratamento que suaviza e rejuvenesce os pés",
          duration: "45 min",
          category: "Cuidados dos Pés",
          features: ["Peeling suave", "Hidratação", "Pés macios"]
        }
      ]
    }
  };

  const currentService = services[activeTab as keyof typeof services];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-luxury-fade-in">
            <Badge variant="outline" className="mb-4 px-6 py-2 text-primary border-primary/20">
              Nossos Serviços
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Tratamentos <span className="text-primary">Exclusivos</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Descubra nossa seleção completa de tratamentos premium, 
              cada um desenvolvido com a mais alta tecnologia e expertise francesa.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12 h-14 bg-secondary/50">
              <TabsTrigger 
                value="facial" 
                className="flex items-center gap-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Rosto</span>
              </TabsTrigger>
              <TabsTrigger 
                value="body"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Corpo</span>
              </TabsTrigger>
              <TabsTrigger 
                value="epilation"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">Epilação</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="animate-luxury-fade-in">
              {/* Service Overview */}
              <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                    {currentService.subtitle}
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                    {currentService.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {currentService.description}
                  </p>
                </div>
                <div className="relative">
                  <img 
                    src={currentService.image} 
                    alt={currentService.title}
                    className="w-full h-[400px] object-cover rounded-2xl shadow-elevated"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl" />
                </div>
              </div>

              {/* Treatment Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentService.treatments.map((treatment, index) => (
                  <Card 
                    key={index} 
                    className="group hover-luxury bg-gradient-card border-0 shadow-card overflow-hidden"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {treatment.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {treatment.duration}
                        </div>
                      </div>
                      <CardTitle className="text-lg font-serif group-hover:text-primary transition-colors">
                        {treatment.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {treatment.description}
                      </p>
                      <div className="space-y-2">
                        {treatment.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Star className="h-3 w-3 text-luxury" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Services;