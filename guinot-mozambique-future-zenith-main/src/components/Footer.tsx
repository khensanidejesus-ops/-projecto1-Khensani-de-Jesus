import { Button } from '@/components/ui/button';
import { Phone, MapPin, Mail, Instagram, Facebook, Heart, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
const Footer = () => {
  const quickLinks = [{
    name: 'Início',
    href: '/'
  }, {
    name: 'Sobre Nós',
    href: '/sobre-nos'
  }, {
    name: 'Tratamentos',
    href: '/tratamentos'
  }, {
    name: 'Benefícios',
    href: '/beneficios'
  }, {
    name: 'Contacto',
    href: '/contacto'
  }];
  const treatments = ['Tratamentos Faciais', 'Tratamentos Corporais', 'Epilação Profissional', 'Age Summum', 'Lift Summum', 'Slim Logic'];
  return <footer className="bg-gradient-to-b from-background to-secondary/20 border-t border-border/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-serif font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                GUINOT
              </h3>
              <p className="text-lg text-muted-foreground">Moçambique</p>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Há mais de 30 anos, a Guinot é sinônimo de excelência em tratamentos 
              de beleza. Em Maputo, oferecemos a verdadeira experiência francesa 
              com tecnologia de ponta.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/guinot_mozambique?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-primary rounded-full hover:shadow-luxury transition-all duration-300 hover-glow">
                <Instagram className="h-4 w-4 text-primary-foreground" />
              </a>
              <a href="https://www.facebook.com/guinotmozambique" target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-primary rounded-full hover:shadow-luxury transition-all duration-300 hover-glow">
                <Facebook className="h-4 w-4 text-primary-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Links Rápidos</h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <Link 
                  key={index} 
                  to={link.href} 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Tratamentos</h4>
            <div className="space-y-3">
              {treatments.map((treatment, index) => <div key={index} className="text-muted-foreground">
                  {treatment}
                </div>)}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Baia Mall, G105</p>
                  <p className="text-sm text-muted-foreground">Maputo, Moçambique</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+258865614659" className="hover:text-primary transition-colors">
                  +258 86 561 4659
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:info@guinot.mz" className="hover:text-primary transition-colors">
                  info@guinot.mz
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Horário de Funcionamento</p>
                  <p className="text-sm text-muted-foreground">Seg - Sáb: 9h - 19h</p>
                  <p className="text-sm text-muted-foreground">Dom: 10h - 17h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-border/20 bg-gradient-hero">
        
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border/20 bg-secondary/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 Guinot Moçambique. Todos os direitos reservados.</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Feito com</span>
              <Heart className="h-4 w-4 text-primary" />
              <span>em Maputo</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <button className="text-muted-foreground hover:text-primary transition-colors">
                Política de Privacidade
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;