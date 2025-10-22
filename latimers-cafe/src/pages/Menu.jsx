import { useState, useMemo } from 'react';
import MenuItem from '../components/Sections/MenuItem';
import { menuItems, menuCategories } from '../data/menuItems';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const filteredAndSortedItems = useMemo(() => {
    let filtered = menuItems;
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    // Sort items
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    return filtered;
  }, [selectedCategory, sortBy]);

  const handleAddToCart = (item) => {
    console.log('Added to cart:', item);
    // Cart functionality would go here
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-seafood-dark text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-gray-300">
            Discover our exquisite selection of fresh seafood dishes
          </p>
        </div>
      </section>

      {/* Menu Controls */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {menuCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 ${
                    selectedCategory === category
                      ? 'bg-seafood-medium text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-seafood-medium"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedItems.map((item) => (
              <MenuItem 
                key={item.id} 
                item={item} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredAndSortedItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;