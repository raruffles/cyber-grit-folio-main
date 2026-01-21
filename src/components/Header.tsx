import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Trabalhos", href: "/trabalhos" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-display text-xl font-bold tracking-widest">
            <span className="text-primary">R</span>APHAEL<span className="text-outline-thin ml-1">L</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <Link
                key={i}
                to={item.href}
                className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => document.documentElement.classList.toggle('dark')}
              className="cyber-border px-4 py-2 font-display text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
            >
              Modo Escuro
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden cyber-border p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border">
          <nav className="container mx-auto px-4 py-6 space-y-4">
            {navItems.map((item, i) => (
              <Link
                key={i}
                to={item.href}
                className="block font-mono text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-primary mr-2">0{i + 1}</span>
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <Link
                to="/contato"
                className="block cyber-border bg-foreground text-background px-4 py-3 font-display text-xs tracking-widest uppercase text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Hire Me
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
