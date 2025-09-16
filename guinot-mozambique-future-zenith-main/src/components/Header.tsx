import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Sobre Nós', href: '/sobre-nos' },
    { name: 'Tratamentos', href: '/tratamentos' },
    { name: 'Benefícios', href: '/beneficios' },
    { name: 'Contacto', href: '/contacto' },
  ];

  const handleNavigation = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 glass border-b border-border/20">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex items-center justify-between py-2 border-b border-border/10">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>+258 86 561 4659</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Baia Mall, G105 Maputo</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://www.instagram.com/guinot_mozambique?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a 
              href="https://www.facebook.com/guinotmozambique" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-serif font-bold bg-gradient-primary bg-clip-text text-transparent">
              GUINOT
              <span className="block text-sm md:text-base font-sans font-normal text-muted-foreground">
                Moçambique
              </span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "text-sm font-medium transition-colors relative group",
                  location.pathname === item.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                )}
              >
                {item.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-gradient-primary transition-all duration-300",
                  location.pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-gradient-card">
              <div className="flex flex-col gap-6 pt-6">
                <div className="text-center">
                  <h2 className="text-xl font-serif font-bold bg-gradient-primary bg-clip-text text-transparent">
                    GUINOT Moçambique
                  </h2>
                </div>
                
                <nav className="flex flex-col gap-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={handleNavigation}
                      className={cn(
                        "text-left py-3 px-4 rounded-lg transition-all duration-300",
                        location.pathname === item.href
                          ? "text-primary bg-secondary/50"
                          : "text-foreground hover:text-primary hover:bg-secondary/50"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>+258 86 561 4659</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Baia Mall, G105 Maputo</span>
                  </div>
                  <div className="flex items-center gap-4 pt-2">
                    <a 
                      href="https://www.instagram.com/guinot_mozambique?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a 
                      href="https://www.facebook.com/guinotmozambique" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;