import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-guinot.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Instituto de Beleza Guinot Moçambique"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto animate-luxury-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-card border border-border/20 mb-8 animate-luxury-scale">
              <Sparkles className="h-4 w-4 text-luxury" />
              <span className="text-sm font-medium text-muted-foreground">
                Instituto de Beleza Premium desde 1972
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                GUINOT
              </span>
              <span className="block text-3xl md:text-4xl lg:text-5xl text-foreground/90 font-sans font-light">
                Moçambique
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Descubra o universo dos tratamentos de beleza exclusivos. 
              Viva um momento único com métodos revolucionários e tecnologia avançada.
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground/80 mb-12 max-w-3xl mx-auto">
              A Guinot usou os últimos avanços da ciência e as descobertas em biologia cutânea 
              para propor tratamentos baseados em técnicas avançadas, confortáveis e agradáveis.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Anos de Excelência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">15+</div>
                <div className="text-sm text-muted-foreground">Tratamentos Exclusivos</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-primary rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-luxury rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </section>
    </div>
  );
};

export default Home;