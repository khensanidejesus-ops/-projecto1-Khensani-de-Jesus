import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail,
  Instagram,
  Facebook,
  Send,
  Calendar
} from 'lucide-react';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Pedido Enviado!",
      description: "Entraremos em contacto consigo brevemente para agendar a sua consulta.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      value: "+258 86 561 4659",
      description: "Ligue para agendar",
      link: "tel:+258865614659"
    },
    {
      icon: MapPin,
      title: "Localização",
      value: "Baia Mall, G105",
      description: "Maputo, Moçambique",
      link: "https://www.google.com/maps/place/Guinot+Maputo/@-25.9370519,32.6271868,620m/data=!3m1!1e3!4m6!3m5!1s0x1ee69bf50b765aa3:0x1dae01b0beaa575c!8m2!3d-25.9373414!4d32.6265645!16s%2Fg%2F11n34xmqb3?authuser=0&entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      icon: Clock,
      title: "Horário",
      value: "Seg - Sáb: 9h - 19h",
      description: "Dom: 10h - 17h",
      link: null
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@guinot.mz",
      description: "Resposta em 24h",
      link: "mailto:info@guinot.mz"
    }
  ];

  const services = [
    "Consulta Personalizada",
    "Tratamentos Faciais",
    "Tratamentos Corporais",
    "Epilação Profissional",
    "Pacotes Especiais",
    "Outro"
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-luxury-fade-in">
          <Badge variant="outline" className="mb-4 px-6 py-2 text-primary border-primary/20">
            Entre em Contacto
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Agende Sua <span className="text-primary">Consulta</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estamos prontos para cuidar da sua beleza. Entre em contacto conosco 
            e descubra o tratamento perfeito para você.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">
                Visite-nos em <span className="text-primary">Maputo</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Localizado no coração de Maputo, no prestigioso Baia Mall, oferecemos 
                a verdadeira experiência Guinot num ambiente luxuoso e acolhedor.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid gap-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const content = (
                  <Card key={index} className="p-4 hover-luxury bg-gradient-card border-0 shadow-card transition-all duration-300">
                    <CardContent className="p-0 flex items-center gap-4">
                      <div className="flex-shrink-0 p-3 bg-gradient-primary rounded-full">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{info.title}</h4>
                        <p className="text-primary font-medium">{info.value}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );

                return info.link ? (
                  <a key={index} href={info.link} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : content;
              })}
            </div>

            {/* Social Media */}
            <Card className="p-6 bg-gradient-hero border-0">
              <CardContent className="p-0">
                <h4 className="text-lg font-serif font-semibold text-primary-foreground mb-4">
                  Siga-nos nas Redes Sociais
                </h4>
                <div className="flex gap-4">
                  <a 
                    href="https://www.instagram.com/guinot_mozambique?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/20 rounded-lg hover:bg-primary-foreground/30 transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-primary-foreground" />
                    <span className="text-primary-foreground text-sm">@guinot_mozambique</span>
                  </a>
                  <a 
                    href="https://www.facebook.com/guinotmozambique" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/20 rounded-lg hover:bg-primary-foreground/30 transition-colors"
                  >
                    <Facebook className="h-4 w-4 text-primary-foreground" />
                    <span className="text-primary-foreground text-sm">Guinot Moçambique</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-gradient-card border-0 shadow-elevated">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl font-serif flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Agendar Consulta
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nome Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="border-border/50 focus:border-primary"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Telefone *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="border-border/50 focus:border-primary"
                      placeholder="+258 xx xxx xxxx"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Tratamento de Interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border/50 rounded-md bg-background focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Selecione um tratamento</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary min-h-[120px]"
                    placeholder="Conte-nos sobre suas necessidades e preferências..."
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:shadow-luxury transition-all duration-300 py-6 text-lg font-medium"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Enviar Pedido de Contacto
                </Button>
              </form>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                * Campos obrigatórios. Responderemos no prazo de 24 horas.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="overflow-hidden border-0 shadow-elevated">
            <div className="h-64 bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">Baia Mall, Loja G105</h4>
                <p className="text-muted-foreground">Maputo, Moçambique</p>
                <Button variant="outline" className="mt-4" asChild>
                  <a 
                    href="https://www.google.com/maps/place/Guinot+Maputo/@-25.9370519,32.6271868,620m/data=!3m1!1e3!4m6!3m5!1s0x1ee69bf50b765aa3:0x1dae01b0beaa575c!8m2!3d-25.9373414!4d32.6265645!16s%2Fg%2F11n34xmqb3?authuser=0&entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Ver no Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;