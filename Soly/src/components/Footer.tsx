
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/images/5d20c92e-9a44-4f3c-88b6-65c5222ead5d.png"
                alt="Soly International Logo" 
                className="h-10 w-10"
              />
            </div>
            <p className="text-muted-foreground mb-4">
              Votre source de confiance pour des produits de qualité supérieure. Des saveurs authentiques pour toutes vos créations culinaires et boissons.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-foreground hover:text-lime-600 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/produits" className="text-foreground hover:text-lime-600 transition-colors">
                  Produits
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-foreground hover:text-lime-600 transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-foreground hover:text-lime-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <address className="not-italic">
              <p className="text-muted-foreground">Sicap Liberté 5 Villa 5586 R</p>
              <p className="text-muted-foreground">Dakar, Sénégal</p>
              <p className="text-muted-foreground mt-2">contact@solyinternational.com</p>
              <p className="text-muted-foreground">+221 77 531 82 90</p>
              <p className="text-muted-foreground mt-2">Livraison rapide en moins de 48h sur Dakar.</p>
              <p className="text-muted-foreground">Commandez 24/24</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Soly International. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
