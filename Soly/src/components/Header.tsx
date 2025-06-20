
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart, User } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const navigate = useNavigate();
  
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-2 py-1">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img 
              src="/images/5d20c92e-9a44-4f3c-88b6-65c5222ead5d.png"
              alt="Soly International Logo" 
              className="h-28 w-auto" // Increased logo size even more
            />
          </Link>
          
          <div className="hidden md:flex items-center space-x-4"> {/* Further reduced spacing */}
            <Link to="/" className="text-foreground text-base font-semibold hover:text-lime-600 transition-colors px-1">
              Accueil
            </Link>
            <Link to="/produits" className="text-foreground text-base font-semibold hover:text-lime-600 transition-colors px-1">
              Produits
            </Link>
            <Link to="/a-propos" className="text-foreground text-base font-semibold hover:text-lime-600 transition-colors px-1">
              À Propos
            </Link>
            <Link to="/contact" className="text-foreground text-base font-semibold hover:text-lime-600 transition-colors px-1">
              Contact
            </Link>
          </div>
          
          <div className="flex items-center space-x-2"> {/* Further reduced spacing */}
            <Link to="/connexion" className="hidden md:flex items-center space-x-1 hover:text-lime-600 transition-colors font-semibold">
              <User className="h-5 w-5" />
              <span>Compte</span>
            </Link>
            
            <Link to="/panier" className="relative">
              <Button variant="ghost" size="icon" className="hover:text-lime-600">
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-lime-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden"
            >
              <div className="space-y-1.5">
                <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 mt-2 border-t animate-fade-in">
            <ul className="space-y-4">
              <li>
                <Link 
                  to="/" 
                  className="block py-2 text-foreground hover:text-lime-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link 
                  to="/produits" 
                  className="block py-2 text-foreground hover:text-lime-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Produits
                </Link>
              </li>
              <li>
                <Link 
                  to="/a-propos" 
                  className="block py-2 text-foreground hover:text-lime-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="block py-2 text-foreground hover:text-lime-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link 
                  to="/connexion" 
                  className="block py-2 text-foreground hover:text-lime-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Connexion / Inscription
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
