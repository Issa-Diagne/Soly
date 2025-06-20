import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProductGrid from '@/components/ProductGrid';
import { getFeaturedProducts } from '@/data/products';
import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Index = () => {
  const featuredProducts = getFeaturedProducts().slice(0, 8); // Limité à 8 produits
  // Check if user is logged in (based on localStorage or session)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-lime-600/90 to-amber-500/80 z-0"></div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-3xl lg:text-4xl font-bold mb-3">
                Produits Authentiques <br />de Qualité Supérieure
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl">
                Découvrez notre sélection de boisson de fruits, cocktails et sirops artisanaux pour des moments de dégustation exceptionnels.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/produits">
                  <Button size="lg" className="bg-lime-600 hover:bg-lime-700">
                    Découvrir nos produits
                  </Button>
                </Link>
                <Link to="/a-propos">
                  <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/20">
                    À propos de nous
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden md:flex justify-center items-center w-full h-80 px-16">
              <img 
                src="/images/9b144627-5058-40f3-a4f4-1213c3eecd5e.png" 
                alt="Soly Gingembre" 
                className="h-80 w-auto object-contain animate-bounce-slow z-10"
              />
              <img 
                src="/images/e62d2dca-bb70-4a5d-80be-c99baa700f0b.png" 
                alt="Soly Bissap" 
                className="h-80 w-auto object-contain animate-bounce-slow animation-delay-500 absolute -left-32 z-10"
              />
              <img 
                src="/images/tamarin-can.png" 
                alt="Soly Tamarin" 
                className="h-80 w-auto object-contain animate-bounce-slow animation-delay-500 absolute -right-32 z-50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Notre Savoir-Faire</h2>
              <p className="text-muted-foreground mb-4">
                Soly International sélectionne les meilleurs ingrédients pour créer des produits d'exception. Notre engagement envers la qualité et l'authenticité nous a permis de devenir une référence dans le monde des boissons traditionnelles africaines.
              </p>
              <p className="text-muted-foreground mb-6">
                Nos recettes traditionnelles, alliées à des techniques modernes, garantissent des saveurs intenses et naturelles pour tous vos moments de dégustation.
              </p>
              <Link to="/a-propos">
                <Button variant="outline" className="border-lime-600 text-lime-600 hover:bg-lime-600 hover:text-white">
                  En savoir plus
                </Button>
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/b38a8e02-5434-44a5-a12e-1f9921488960.png"
                alt="Notre production"
                className="h-full w-full object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Nos Produits Vedettes</h2>
            <Link to="/produits" className="text-lime-600 hover:text-lime-700 transition-colors">
              Voir tous les produits
            </Link>
          </div>

          {isLoggedIn ? (
            <Carousel className="w-full">
              <CarouselContent>
                {featuredProducts.map((product) => (
                  <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Link to={`/produit/${product.id}`} className="block">
                        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                          <div className="h-48 overflow-hidden">
                            <img 
                              src={product.imageUrl} 
                              alt={product.name} 
                              className="w-full h-full object-contain transition-transform hover:scale-105 duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <div className="flex justify-between items-start">
                              <h3 className="font-bold text-lg mb-1 hover:text-lime-600 transition-colors">
                                {product.name}
                              </h3>
                              <span className="text-lime-600 font-bold">{product.price.toLocaleString()} FCFA</span>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center mt-4">
                <CarouselPrevious className="relative static translate-y-0 left-0 mr-2" />
                <CarouselNext className="relative static translate-y-0 right-0 ml-2" />
              </div>
            </Carousel>
          ) : (
            <ProductGrid products={featuredProducts} />
          )}
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Nos Catégories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Jus de Bissap",
                description: "Jus naturels en bouteille en verre de 1L",
                image: "/images/b38a8e02-5434-44a5-a12e-1f9921488960.png",
                link: "/produits"
              },
              {
                name: "Jus de Gingembre",
                description: "Mélanges savoureux de fruits et d'épices",
                image: "/images/3de0d176-8aaa-4227-a361-5866a0158785.png",
                link: "/produits"
              },
              {
                name: "Jus de Bouye",
                description: "Jus du fruit du baobab, riche en vitamines",
                image: "/images/25f7f59a-443a-4a49-94f6-0cc87cf8c8ed.png",
                link: "/produits"
              },
              {
                name: "Jus de Tamarin",
                description: "Jus au goût unique et légèrement acidulé",
                image: "/images/78f5d515-bcd5-4d38-9cba-188f436ea9b8.png",
                link: "/produits"
              },
            ].map((category, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-contain p-2 transition-transform hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <Link to={`${category.link}?category=${encodeURIComponent(category.name)}`}>
                    <Button variant="outline" className="w-full border-lime-600 text-lime-600 hover:bg-lime-600 hover:text-white">
                      Découvrir
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16 bg-lime-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à découvrir nos produits ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Commandez dès maintenant et transformez vos boissons et desserts en expériences gustatives exceptionnelles.
          </p>
          <Link to="/produits">
            <Button size="lg" className="bg-white text-lime-600 hover:bg-lime-50">
              Voir tous nos produits
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;