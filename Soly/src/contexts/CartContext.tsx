
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product } from '@/types/product';
import { useToast } from "@/hooks/use-toast";

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();
  
  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity, 
    0
  );
  
  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
      }
    }
  }, []);
  
  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      
      if (existingItem) {
        // Check if adding would exceed stock
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
          toast({
            title: "Quantité limitée",
            description: `Il ne reste que ${product.stock} unités en stock.`,
            variant: "destructive"
          });
          return prevItems.map(item => 
            item.product.id === product.id 
              ? { ...item, quantity: product.stock } 
              : item
          );
        }
        
        toast({
          title: "Panier mis à jour",
          description: `${product.name} (${quantity} ajouté)`,
        });
        
        return prevItems.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      
      toast({
        title: "Produit ajouté",
        description: `${product.name} ajouté à votre panier`,
      });
      
      return [...prevItems, { product, quantity }];
    });
  };

  // Remove product from cart
  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => {
      const itemToRemove = prevItems.find(item => item.product.id === productId);
      
      if (itemToRemove) {
        toast({
          title: "Produit retiré",
          description: `${itemToRemove.product.name} retiré de votre panier`,
        });
      }
      
      return prevItems.filter(item => item.product.id !== productId);
    });
  };

  // Update quantity of product in cart
  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems(prevItems => {
      const product = prevItems.find(item => item.product.id === productId)?.product;
      
      if (product && quantity > product.stock) {
        toast({
          title: "Quantité limitée",
          description: `Il ne reste que ${product.stock} unités en stock.`,
          variant: "destructive"
        });
        quantity = product.stock;
      }
      
      if (quantity <= 0) {
        return prevItems.filter(item => item.product.id !== productId);
      }
      
      return prevItems.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    toast({
      title: "Panier vidé",
      description: "Tous les produits ont été retirés du panier",
    });
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
