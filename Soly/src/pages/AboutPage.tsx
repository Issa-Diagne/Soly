
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-lime-600/90 to-amber-500/80">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-6 text-white">À Propos de Soly International</h1>
          <p className="text-lg text-white max-w-3xl mx-auto">
            Depuis notre fondation en 2015, nous nous sommes engagés à créer des boissons naturelles de la plus haute qualité, en utilisant des fruits locaux et des recettes traditionnelles.
          </p>
        </div>
      </section>
      
      {/* Founder Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/d3fa39df-14f7-46e4-abfd-574c6987f350.png"
                alt="Mme Olga AFFOUDJI - Fondatrice de Soly International"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Notre Fondatrice</h2>
              <h3 className="text-xl font-semibold mb-4">Mme Olga AFFOUDJI - PDG et Fondatrice de SOLY</h3>
              <p className="text-muted-foreground mb-4">
                L'idée du projet est venue lors d'une association avec un partenaire pour lancer un projet d'afrobusiness (agriculture, élevage et pêche). Après plusieurs présentations de projet à des proches en 2015, une suggestion a été faite à la promotrice pour investir sur un projet à petite échelle plus particulièrement la transformation de fruits locaux.
              </p>
              <p className="text-muted-foreground mb-4">
                C'est bien en 2017 et après une longue carrière dans les organisations non gouvernementales et organismes internationaux, que la promotrice décide d'entreprendre en décembre 2017. Suite à un voyage d'affaire en Côte d'ivoire, qu'elle prend la décision de se lancer dans la production de jus et de sirops à base de fruits locaux.
              </p>
              <p className="text-muted-foreground mb-6">
                Elle commence d'abord par une production artisanale pour sa famille et ses proches avant de faire quelques expositions à Dakar après une formation à l'ITA. Aujourd'hui Soly existe sur le marché sénégalais mais aussi mauritanien.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Company Stats */}
      <section className="py-16 bg-lime-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center border-r border-lime-500 md:border-r-1">
              <p className="text-5xl font-bold mb-2">10000</p>
              <p className="text-xl">Satisfaction des clients</p>
            </div>
            
            <div className="text-center border-r border-lime-500 md:border-r-1">
              <p className="text-5xl font-bold mb-2">20</p>
              <p className="text-xl">SAVEURS</p>
            </div>
            
            <div className="text-center border-r border-lime-500 md:border-r-1">
              <p className="text-5xl font-bold mb-2">8</p>
              <p className="text-xl">ANS DE LABEUR</p>
            </div>
            
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">3</p>
              <p className="text-xl">POINTS DE VENTE</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* International Presence */}
      <section className="py-16 bg-lime-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Présent au Sénégal et en Mauritanie</h2>
              <p className="text-xl mb-6">Bientôt disponible dans toute la sous région.</p>
              <p className="mb-4">
                Soly International propose des boissons pasteurisées saints sans additifs sans produits chimiques avec autorisation FRA pour vos papilles gustatives. Des boissons avec sucre diabétique pas encore présentes sur le marché et des croquettes au four à base de farine de blé.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <Link to="/produits">
                  <Button className="bg-white text-lime-700 hover:bg-amber-50 font-bold">
                    BOUTIQUE
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button className="bg-white text-lime-700 hover:bg-amber-50 font-bold">
                    NOUS CONTACTER
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block relative h-96">
              <img
                src="/images/6b98d611-e76d-4642-9876-1dfd8f7bacad.png"
                alt="Notre présence internationale"
                className="h-full w-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Values */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Qualité Premium",
                description: "Nous n'utilisons que des ingrédients de la plus haute qualité pour créer des boissons exceptionnelles qui se démarquent par leur goût authentique et leur richesse aromatique."
              },
              {
                title: "Tradition & Innovation",
                description: "Tout en respectant les recettes traditionnelles qui ont fait notre renommée, nous innovons constamment pour créer de nouvelles saveurs et expériences gustatives."
              },
              {
                title: "Engagement Durable",
                description: "Nous nous engageons à minimiser notre impact environnemental à travers des pratiques durables, des emballages éco-responsables et des partenariats avec des producteurs locaux."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl mb-4 text-amber-600">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Notre Processus de Fabrication</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Sélection des Fruits",
                description: "Nous sélectionnons minutieusement des fruits locaux de la plus haute qualité."
              },
              {
                step: "2",
                title: "Préparation Artisanale",
                description: "Chaque lot est préparé à la main selon nos recettes traditionnelles transmises de génération en génération."
              },
              {
                step: "3",
                title: "Pasteurisation",
                description: "Nos boissons sont pasteurisées pour garantir leur qualité et leur sécurité sans additifs ni produits chimiques."
              },
              {
                step: "4",
                title: "Conditionnement Soigneux",
                description: "Chaque bouteille est remplie et étiquetée avec soin pour préserver la qualité et la fraîcheur du produit."
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="font-bold text-xl mb-2">{process.title}</h3>
                <p className="text-muted-foreground">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16 bg-lime-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Découvrez l'Excellence de Nos Produits</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Explorez notre gamme de produits et transformez vos boissons et desserts en expériences gustatives inoubliables.
          </p>
          <Link to="/produits">
            <Button size="lg" className="bg-white text-lime-600 hover:bg-amber-50 font-bold">
              Découvrir Nos Produits
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
