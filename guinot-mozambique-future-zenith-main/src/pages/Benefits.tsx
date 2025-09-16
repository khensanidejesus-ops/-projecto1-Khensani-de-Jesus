import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Shield, 
  Clock, 
  Award, 
  Users, 
  Zap,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Resultados Visíveis",
      description: "Resultados mensuráveis logo nas primeiras sessões com tecnologia avançada",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Segurança & Qualidade",
      description: "Métodos exclusivos sem resina, reduzindo riscos alérgicos e irritações",
      color: "text-luxury"
    },
    {
      icon: Clock,
      title: "Eficiência Comprovada",
      description: "Tratamentos otimizados que combinam tradição francesa com inovação",
      color: "text-accent"
    },
    {
      icon: Award,
      title: "Expertise Profissional",
      description: "Equipe especializada nos métodos exclusivos da marca Guinot",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Cada tratamento é adaptado ao seu tipo de pele e necessidades específicas",
      color: "text-luxury"
    },
    {
      icon: Zap,
      title: "Tecnologia Avançada",
      description: "Últimas descobertas em biologia cutânea e ingredientes de alta performance",
      color: "text-accent"
    }
  ];

  const stats = [
    {
      number: "98%",
      label: "Satisfação dos Clientes",
      description: "Clientes recomendam nossos tratamentos"
    },
    {
      number: "72h",
      label: "Resultados Visíveis",
      description: "Primeiros resultados após o tratamento"
    },
    {
      number: "50+",
      label: "Anos de Tradição",
      description: "Expertise em beleza e estética"
    },
    {
      number: "15+",
      label: "Tratamentos Exclusivos",
      description: "Métodos únicos e patenteados"
    }
  ];

  const guarantees = [
    "Produtos 100% franceses de alta qualidade",
    "Métodos exclusivos e patenteados",
    "Profissionais certificados pela Guinot",
    "Resultados garantidos ou reembolso",
    "Ambiente higiênico e seguro",
    "Atendimento premium personalizado"
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <section className="py-24 bg-gradient-to-b from-secondary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-luxury-fade-in">
            <Badge variant="outline" className="mb-4 px-6 py-2 text-primary border-primary/20">
              Resultados & Benefícios
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Por Que Escolher a <span className="text-primary">Guinot</span>?
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Descubra os benefícios únicos que fazem da Guinot a escolha premium 
              para cuidados de beleza em Moçambique.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card 
                  key={index} 
                  className="group p-6 hover-luxury bg-gradient-card border-0 shadow-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-xl font-serif font-semibold mb-4 group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">
              Números que <span className="text-primary">Impressionam</span>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center animate-luxury-scale" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg font-semibold mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantees Section */}
          <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-hero border-0 mb-20">
            <CardContent className="p-0">
              <div className="text-center mb-8">
                <TrendingUp className="h-12 w-12 text-primary-foreground mx-auto mb-4" />
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-4">
                  Nossa Garantia de Qualidade
                </h2>
                <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                  Comprometemo-nos com a excelência em cada detalhe da sua experiência conosco.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {guarantees.map((guarantee, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-luxury flex-shrink-0" />
                    <span className="text-primary-foreground/90">{guarantee}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Innovation Section */}
          <div className="text-center">
            <div className="max-w-4xl mx-auto">
              <Badge className="mb-6 px-6 py-3 bg-luxury/10 text-luxury border-luxury/20">
                Inovação Científica
              </Badge>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                A Ciência por Trás da <span className="text-primary">Beleza</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                A Guinot investiu décadas em pesquisa científica para desenvolver formulações exclusivas 
                e métodos revolucionários. Cada produto e tratamento é resultado de estudos aprofundados 
                em biologia cutânea e dermatologia avançada.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-2xl font-serif font-bold text-primary mb-2">25+</div>
                  <div className="text-sm text-muted-foreground">Patentes Registadas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-serif font-bold text-primary mb-2">5M+</div>
                  <div className="text-sm text-muted-foreground">Horas de Pesquisa</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-serif font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Origem Francesa</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefits;