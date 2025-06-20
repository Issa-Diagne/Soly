
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, X, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const checkoutFormSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  phoneNumber: z.string().min(9, "Numéro de téléphone invalide").max(15, "Numéro de téléphone trop long"),
  address: z.string().min(5, "Adresse requise"),
  postalCode: z.string(),
  city: z.string().min(2, "Ville requise"),
  paymentMethod: z.enum(["wave", "orange_money"], {
    required_error: "Veuillez sélectionner une méthode de paiement",
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();
  
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      address: "",
      postalCode: "",
      city: "",
      paymentMethod: "wave",
    }
  });
  
  // Handle checkout
  const handleCheckout = () => {
    setIsDialogOpen(true);
  };
  
  // Mock completion of order
  const completeOrder = (values: CheckoutFormValues) => {
    console.log("Order completed with values:", values);
    
    // Store order information for the confirmation page
    sessionStorage.setItem("orderDetails", JSON.stringify({
      ...values,
      orderItems: cartItems,
      totalPrice,
    }));
    
    clearCart();
    setIsDialogOpen(false);
    navigate('/commande-confirmee');
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="rounded-full bg-amber-100 w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="h-12 w-12 text-amber-600" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-8">
            Ajoutez des produits à votre panier pour commencer vos achats.
          </p>
          <Link to="/produits">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
              Découvrir nos produits
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Votre Panier</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 pb-0">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b">
                <div className="col-span-6">
                  <span className="font-semibold">Produit</span>
                </div>
                <div className="col-span-2 text-center">
                  <span className="font-semibold">Prix</span>
                </div>
                <div className="col-span-2 text-center">
                  <span className="font-semibold">Quantité</span>
                </div>
                <div className="col-span-2 text-right">
                  <span className="font-semibold">Total</span>
                </div>
              </div>
            </div>
            
            <ul className="divide-y">
              {cartItems.map((item) => {
                const { product, quantity } = item;
                return (
                  <li key={product.id} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      {/* Product Info */}
                      <div className="md:col-span-6 flex gap-4">
                        <Link to={`/produit/${product.id}`} className="flex-shrink-0">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="w-20 h-20 object-cover rounded"
                          />
                        </Link>
                        <div>
                          <Link 
                            to={`/produit/${product.id}`} 
                            className="font-medium hover:text-amber-600 transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">{product.volume}</p>
                          
                          {/* Mobile: Price and Remove (only visible on small screens) */}
                          <div className="flex items-center justify-between mt-2 md:hidden">
                            <span className="font-semibold">{product.price.toFixed(2)} €</span>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => removeFromCart(product.id)}
                              className="text-red-500 p-0 h-auto"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Price - Desktop */}
                      <div className="hidden md:block md:col-span-2 text-center">
                        <span>{product.price.toFixed(2)} €</span>
                      </div>
                      
                      {/* Quantity */}
                      <div className="md:col-span-2 flex justify-center">
                        <div className="flex items-center border rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            disabled={quantity <= 1}
                            className="h-8 w-8"
                          >
                            -
                          </Button>
                          <span className="w-8 text-center">{quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            disabled={quantity >= product.stock}
                            className="h-8 w-8"
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      
                      {/* Total and Remove - Desktop */}
                      <div className="hidden md:flex md:col-span-2 items-center justify-end">
                        <span className="font-semibold">{(product.price * quantity).toFixed(2)} €</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeFromCart(product.id)}
                          className="text-red-500 ml-2"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Mobile: Item Total (only visible on small screens) */}
                      <div className="md:hidden flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total:</span>
                        <span className="font-semibold">{(product.price * quantity).toFixed(2)} €</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            
            <div className="p-6 border-t flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => clearCart()}
              >
                Vider le panier
              </Button>
              <Link to="/produits">
                <Button variant="outline">
                  Continuer les achats
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-bold mb-4">Récapitulatif de la commande</h2>
            
            <div className="space-y-2 text-sm border-b pb-4 mb-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sous-total</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Livraison</span>
                <span>Gratuite</span>
              </div>
            </div>
            
            <div className="flex justify-between font-bold mb-6">
              <span>Total</span>
              <span className="text-amber-600">{totalPrice.toFixed(2)} €</span>
            </div>
            
            <Button 
              className="w-full bg-amber-600 hover:bg-amber-700" 
              size="lg"
              onClick={handleCheckout}
            >
              Procéder au paiement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            {/* Payment methods info */}
            <div className="mt-4 text-center text-xs text-muted-foreground">
              <p>Nous acceptons les modes de paiement suivants:</p>
              <div className="flex justify-center space-x-2 mt-2">
                <div className="px-2 py-1 rounded bg-muted">Wave</div>
                <div className="px-2 py-1 rounded bg-muted">Orange Money</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Checkout Dialog with Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Finaliser la commande</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(completeOrder)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom</FormLabel>
                      <FormControl>
                        <Input placeholder="Jean" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input placeholder="Dupont" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="jean.dupont@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Numéro de téléphone <span className="text-red-500">*</span></FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+221 77 123 45 67" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Rue du Commerce" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Code Postal</FormLabel>
                      <FormControl>
                        <Input placeholder="75001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Ville</FormLabel>
                      <FormControl>
                        <Input placeholder="Paris" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Méthode de paiement <span className="text-red-500">*</span></FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <div className="flex items-center space-x-3 space-y-0">
                          <RadioGroupItem value="wave" id="wave" />
                          <Label htmlFor="wave" className="font-normal cursor-pointer">
                            Wave
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 space-y-0">
                          <RadioGroupItem value="orange_money" id="orange_money" />
                          <Label htmlFor="orange_money" className="font-normal cursor-pointer">
                            Orange Money
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700">
                  Confirmer la commande
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CartPage;
