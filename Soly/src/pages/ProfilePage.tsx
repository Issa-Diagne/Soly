import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { User, ShoppingBag, MapPin, CreditCard } from 'lucide-react';

const ProfilePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  // Données fictives pour la démonstration
  const userData = {
    firstName: 'Issa',
    lastName: 'Diagne',
    email: 'majagne1@gmail.com',
    phone: '+221 77 123 45 67',
    address: 'Rue 10, Villa 123, Dakar, Sénégal'
  };
  
  const orderHistory = [
    { 
      id: 'CMD-001', 
      date: '15 Mai 2023', 
      total: '12,500 FCFA',
      status: 'Livré',
      items: ['Jus de Bissap Rouge (1L)', 'Cocktail Gingembre Ananas (1L)']
    },
    { 
      id: 'CMD-002', 
      date: '23 Juin 2023', 
      total: '8,500 FCFA',
      status: 'Livré',
      items: ['Sirop de Tamarin (1L)', 'Croquettes au four (100g)', 'Miel naturel (500g)']
    }
  ];
  
  const handleUpdateProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    
    // Simulation de mise à jour du profil
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Profil mis à jour",
        description: "Vos informations personnelles ont été mises à jour avec succès.",
      });
    }, 1500);
  };
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Mon Compte</h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos informations personnelles, vos commandes et vos adresses.
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full md:grid-cols-3 grid-cols-1 mb-6 gap-2">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" /> Profil
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Commandes
            </TabsTrigger>
            <TabsTrigger value="addresses" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Adresses
            </TabsTrigger>
          </TabsList>
          
          {/* Profile Tab */}
          <TabsContent value="profile">
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">Prénom</Label>
                  <Input 
                    id="first-name"
                    defaultValue={userData.firstName}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Nom</Label>
                  <Input 
                    id="last-name"
                    defaultValue={userData.lastName}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"
                  type="email"
                  defaultValue={userData.email}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input 
                  id="phone"
                  type="tel"
                  defaultValue={userData.phone}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="current-password">Mot de passe actuel</Label>
                <Input 
                  id="current-password" 
                  type="password"
                  placeholder="Laissez vide pour ne pas changer"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-password">Nouveau mot de passe</Label>
                  <Input 
                    id="new-password" 
                    type="password"
                    placeholder="Laissez vide pour ne pas changer"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirmer le nouveau mot de passe</Label>
                  <Input 
                    id="confirm-password" 
                    type="password"
                    placeholder="Laissez vide pour ne pas changer"
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  className="bg-lime-600 hover:bg-lime-700"
                  disabled={isLoading}
                >
                  {isLoading ? "Mise à jour..." : "Mettre à jour le profil"}
                </Button>
              </div>
            </form>
          </TabsContent>
          
          {/* Orders Tab */}
          <TabsContent value="orders">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Historique des commandes</h3>
              
              {orderHistory.length > 0 ? (
                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex flex-wrap justify-between items-center mb-2">
                        <div>
                          <span className="font-bold">Commande #{order.id}</span>
                          <span className="text-sm text-muted-foreground ml-2">({order.date})</span>
                        </div>
                        <div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            order.status === 'Livré' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1 mb-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="text-sm">{item}</div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center border-t pt-2">
                        <span className="font-semibold">Total</span>
                        <span className="font-bold text-lime-600">{order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-40" />
                  <p>Vous n'avez pas encore de commandes.</p>
                  <Button className="mt-4 bg-lime-600 hover:bg-lime-700" asChild>
                    <a href="/produits">Commencer mes achats</a>
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
          
          {/* Addresses Tab */}
          <TabsContent value="addresses">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Mes adresses</h3>
              
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold">Adresse de livraison principale</h4>
                    <p className="text-muted-foreground mt-1">{userData.address}</p>
                  </div>
                  <Button variant="outline" size="sm">Modifier</Button>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Méthodes de paiement</h3>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <CreditCard className="h-4 w-4" /> Ajouter
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold">Wave</h4>
                  <p className="text-sm text-muted-foreground">+221 77 XXX XX XX</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold">Orange Money</h4>
                  <p className="text-sm text-muted-foreground">+221 77 XXX XX XX</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Featured Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Nos produits vedettes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="/images/66dc2214-8359-440f-a0ea-ab8ad38fed5c.png" alt="Miel naturel" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Miel Naturel</h3>
              <p className="text-muted-foreground mb-4">Miel 100% naturel, riche en saveurs et en bienfaits.</p>
              <Button className="w-full bg-lime-600 hover:bg-lime-700">
                Découvrir
              </Button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1574880141163-d07a5bfd8fe3?q=80&w=1887&auto=format&fit=crop" alt="Jus de Bissap Rouge" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Jus de Bissap Rouge</h3>
              <p className="text-muted-foreground mb-4">Notre jus signature, rafraîchissant et riche en saveurs.</p>
              <Button className="w-full bg-lime-600 hover:bg-lime-700">
                Découvrir
              </Button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1661290904766-b2a3b74e0422?q=80&w=2070&auto=format&fit=crop" alt="Croquettes au four" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Croquettes au Four</h3>
              <p className="text-muted-foreground mb-4">Délicieuses croquettes préparées au four, saines et croustillantes.</p>
              <Button className="w-full bg-lime-600 hover:bg-lime-700">
                Découvrir
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
