import { useState, useEffect } from 'react';
import Hero from '../components/Sections/Hero';
import MenuItem from '../components/Sections/MenuItem';
import { featuredMenuItems } from '../data/menuItems';

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setFeaturedItems(featuredMenuItems);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (item) => {
    console.log('Added to cart:', item);
    // In a real app, you would update cart state here
  };

  return (
    <div>
      <Hero />
      
      {/* Featured Menu Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Featured Dishes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Taste our chef's special selections, made with the freshest catch of the day
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-seafood-medium"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredItems.map((item) => (
                <MenuItem 
                  key={item.id} 
                  item={item} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="section-padding bg-blend-color overlay bg-gray-800 bg-opacity-90">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🕒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Opening Hours</h3>
              <p className="text-gray-600">
                Mon-Thu: 11am - 9pm<br />
                Fri-Sun: 11am - 10pm
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-600">
                123 Harbor View Drive<br />
                Seaside City, SC 12345
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Reservations</h3>
              <p className="text-gray-600">
                (555) 123-4567<br />
                reservations@latimerscafe.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;