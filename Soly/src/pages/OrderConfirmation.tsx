
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface OrderDetails {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  paymentMethod: string;
}

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [paymentLink, setPaymentLink] = useState<string>('');
  
  useEffect(() => {
    const storedDetails = sessionStorage.getItem('orderDetails');
    if (storedDetails) {
      setOrderDetails(JSON.parse(storedDetails));
      
      // Générer un faux lien de paiement pour la démonstration
      // Dans un environnement de production, ce lien viendrait de votre API de paiement
      const orderId = Math.random().toString(36).substring(2, 10).toUpperCase();
      const demoPaymentLink = `https://payment.solydrinks.com/${orderId}`;
      setPaymentLink(demoPaymentLink);
      
      // Simuler l'envoi d'un SMS (dans un environnement réel, ceci serait fait côté serveur)
      console.log(`SMS envoyé à ${JSON.parse(storedDetails).phoneNumber} avec le lien de paiement: ${demoPaymentLink}`);
      toast({
        title: "SMS envoyé",
        description: `Un SMS a été envoyé au ${JSON.parse(storedDetails).phoneNumber}`,
      });
    } else {
      // Si pas de détails de commande, rediriger vers la page d'accueil
      navigate('/');
    }
    
    // Nettoyer les données stockées après le chargement
    return () => {
      sessionStorage.removeItem('orderDetails');
    };
  }, [navigate]);
  
  if (!orderDetails) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Chargement des détails de votre commande...</p>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="rounded-full bg-green-100 w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Commande confirmée !</h1>
        <p className="text-muted-foreground mb-8">
          Merci pour votre commande, {orderDetails.firstName} {orderDetails.lastName}.
          Un email de confirmation a été envoyé à {orderDetails.email}.
          Un SMS contenant le lien de paiement {orderDetails.paymentMethod === 'wave' ? 'Wave' : 'Orange Money'} a 
          également été envoyé au {orderDetails.phoneNumber}.
        </p>
        
        <div className="bg-secondary rounded-lg p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold mb-4">Instructions de paiement</h2>
          <p className="mb-2">
            1. Vérifiez votre téléphone pour le SMS contenant le lien de paiement.
          </p>
          <p className="mb-2">
            2. Cliquez sur le lien et suivez les instructions pour compléter votre paiement via {orderDetails.paymentMethod === 'wave' ? 'Wave' : 'Orange Money'}.
          </p>
          <p className="mb-4">
            3. Une fois le paiement effectué, votre commande sera traitée et préparée pour expédition.
          </p>
          
          {paymentLink && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
              <p className="font-medium mb-2">Votre lien de paiement:</p>
              <a 
                href={paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 underline break-all"
              >
                {paymentLink}
              </a>
              <p className="text-xs mt-2 text-muted-foreground">
                Ce même lien a été envoyé par SMS à votre numéro de téléphone.
              </p>
            </div>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 w-full sm:w-auto">
              Retour à l'accueil
            </Button>
          </Link>
          <Link to="/produits">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Continuer vos achats
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
