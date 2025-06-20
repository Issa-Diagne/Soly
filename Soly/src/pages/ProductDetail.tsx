
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, getProductsByCategory } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Produit non trouvé</h1>
        <p className="mb-8">Le produit que vous recherchez n'existe pas.</p>
        <Button onClick={() => navigate('/produits')}>
          Retour aux produits
        </Button>
      </div>
    );
  }
  
  // Get related products (same category)
  const relatedProducts = getProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 4);
    
  // Handle quantity change
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > product.stock) newQuantity = product.stock;
    setQuantity(newQuantity);
  };
  
  // Add to cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center mb-8 text-sm">
        <Link to="/" className="text-muted-foreground hover:text-lime-600">
          Accueil
        </Link>
        <span className="mx-2 text-muted-foreground">/</span>
        <Link to="/produits" className="text-muted-foreground hover:text-lime-600">
          Produits
        </Link>
        <span className="mx-2 text-muted-foreground">/</span>
        <span className="text-foreground">{product.name}</span>
      </div>
      
      {/* Product details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="overflow-hidden rounded-lg shadow-lg">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-auto"
          />
        </div>
        
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center mb-4">
            <span className="text-lime-600 font-bold text-2xl mr-4">
              {product.price.toLocaleString()} FCFA
            </span>
            <span className="text-sm text-muted-foreground">
              {product.volume}
            </span>
          </div>
          
          <div className="mb-6">
            <span className={`inline-block px-3 py-1 rounded-full text-sm ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {product.stock > 0 ? `En stock (${product.stock})` : 'Rupture de stock'}
            </span>
          </div>
          
          <p className="text-muted-foreground mb-8">
            {product.description}
          </p>
          
          <div className="border-t border-b py-4 mb-8">
            <div className="flex items-center">
              <span className="mr-4">Catégorie:</span>
              <Link to={`/produits?category=${product.category}`} className="text-lime-600 hover:underline">
                {product.category}
              </Link>
            </div>
          </div>
          
          {product.stock > 0 && (
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="h-10 w-10"
                >
                  -
                </Button>
                <span className="w-10 text-center">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock}
                  className="h-10 w-10"
                >
                  +
                </Button>
              </div>
              
              <Button 
                onClick={handleAddToCart}
                size="lg"
                className="bg-lime-600 hover:bg-lime-700"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ajouter au panier
              </Button>
            </div>
          )}
          
          {product.stock <= 0 && (
            <Button disabled className="w-full mb-8">
              Produit temporairement indisponible
            </Button>
          )}
          
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-2">Détails du produit:</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              <li>Produit de haute qualité</li>
              <li>Fabriqué artisanalement</li>
              <li>Sans conservateurs artificiels</li>
              <li>Conservation: 3 mois après ouverture</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-2">Modes de paiement:</h3>
            <div className="flex space-x-2 mb-2">
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-md text-sm">Wave</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-sm">Orange Money</span>
            </div>
            <p className="text-sm text-muted-foreground">Livraison rapide en moins de 48h sur Dakar</p>
          </div>
        </div>
      </div>
      
      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Produits associés</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
