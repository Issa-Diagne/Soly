
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
      <Link to={`/produit/${product.id}`} className="block overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="product-image h-56 w-full object-cover"
        />
      </Link>
      
      <div className="p-4">
        <div className="flex justify-between items-start">
          <Link to={`/produit/${product.id}`}>
            <h3 className="font-bold text-lg mb-1 hover:text-lime-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="text-lime-600 font-bold">{product.price.toLocaleString()} FCFA</span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">{product.volume}</p>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center">
          <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {product.stock > 0 ? `En stock (${product.stock})` : 'Rupture de stock'}
          </span>
          
          <Button 
            variant="default" 
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            disabled={product.stock <= 0}
            className="bg-lime-600 hover:bg-lime-700"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
