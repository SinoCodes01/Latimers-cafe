export const menuItems = [
  {
    id: 1,
    name: "Grilled Atlantic Salmon",
    description: "Fresh Atlantic salmon fillet grilled to perfection with lemon butter sauce and seasonal vegetables",
    price: 28.99,
    category: "Mains",
    image: "/src/assets/images/menu/salmon.jpg",
    isPopular: true,
    allergens: ["fish"],
    calories: 450
  },
  {
    id: 2,
    name: "Lobster Thermidor",
    description: "Maine lobster baked with creamy brandy sauce, mushrooms, and Parmesan cheese",
    price: 42.99,
    category: "Mains",
    image: "/src/assets/images/menu/lobster.jpg",
    isPopular: true,
    allergens: ["shellfish", "dairy"],
    calories: 520
  },
  {
    id: 3,
    name: "Crispy Calamari",
    description: "Lightly battered squid rings served with spicy marinara sauce and lemon wedges",
    price: 14.99,
    category: "Starters",
    image: "/src/assets/images/menu/calamari.jpg",
    isPopular: true,
    allergens: ["shellfish", "gluten"],
    calories: 320
  },
  {
    id: 4,
    name: "Seafood Paella",
    description: "Traditional Spanish rice dish with shrimp, mussels, clams, chorizo, and saffron",
    price: 34.99,
    category: "Mains",
    image: "/src/assets/images/menu/paella.jpg",
    isPopular: false,
    allergens: ["shellfish", "gluten"],
    calories: 580
  },
  {
    id: 5,
    name: "New England Clam Chowder",
    description: "Creamy soup loaded with fresh clams, potatoes, and celery",
    price: 12.99,
    category: "Starters",
    image: "/src/assets/images/menu/chowder.jpg",
    isPopular: true,
    allergens: ["shellfish", "dairy"],
    calories: 280
  },
  {
    id: 6,
    name: "Grilled Swordfish Steak",
    description: "Premium swordfish steak with mango salsa and coconut rice",
    price: 32.99,
    category: "Mains",
    image: "/src/assets/images/menu/swordfish.jpg",
    isPopular: false,
    allergens: ["fish"],
    calories: 420
  }
];

export const menuCategories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

export const featuredMenuItems = menuItems.filter(item => item.isPopular);