const MenuItem = ({ item, onAddToCart }) => {
  const { name, description, price, image, category, isPopular } = item;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-48 object-cover"
        />
        {isPopular && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Popular
          </span>
        )}
        <span className="absolute top-2 left-2 bg-seafood-medium text-white px-2 py-1 rounded-full text-xs font-semibold">
          {category}
        </span>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
          <span className="text-lg font-bold text-seafood-medium">${price}</span>
        </div>
        
        <p className="text-gray-600 mb-4">{description}</p>
        
        <button
          onClick={() => onAddToCart(item)}
          className="w-full bg-seafood-medium hover:bg-seafood-dark text-white py-2 rounded-lg transition duration-300"
        >
          Add to Order
        </button>
      </div>
    </div>
  );
};

export default MenuItem;