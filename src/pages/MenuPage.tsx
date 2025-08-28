import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, DollarSign, Plus } from 'lucide-react';
import { mockRestaurants } from '../data/mockData';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';

const MenuPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const restaurant = mockRestaurants.find(r => r.id === parseInt(id || '0'));

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Restaurant not found</h2>
          <Link to="/" className="text-orange-600 hover:text-orange-700">
            Back to restaurants
          </Link>
        </div>
      </div>
    );
  }

  // Group menu items by category
  const menuByCategory = restaurant.menu.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const categories = Object.keys(menuByCategory);
  const filteredMenu = selectedCategory 
    ? { [selectedCategory]: menuByCategory[selectedCategory] }
    : menuByCategory;

  const handleAddItem = (item: MenuItem) => {
    addItem(item, restaurant);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        
        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-6 left-6 bg-white bg-opacity-90 hover:bg-white text-gray-900 p-3 rounded-full transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {restaurant.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white">
            <div className="flex items-center space-x-1">
              <Star className="h-5 w-5 text-yellow-400 fill-current" />
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-5 w-5" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="h-5 w-5" />
              <span>${restaurant.deliveryFee} delivery</span>
            </div>
          </div>
          <div className="mt-2">
            <span className="text-orange-200">Min. order: ${restaurant.minimumOrder}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:space-x-8">
          {/* Sidebar - Categories */}
          {categories.length > 1 && (
            <div className="lg:w-64 mb-8 lg:mb-0">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      !selectedCategory 
                        ? 'bg-orange-100 text-orange-700' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    All Items
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {category} ({menuByCategory[category].length})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Menu Items */}
          <div className="flex-1">
            {Object.entries(filteredMenu).map(([category, items]) => (
              <div key={category} className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category}</h2>
                <div className="grid gap-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                        <div className="flex-1 mb-4 sm:mb-0">
                          {item.imageUrl && (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full sm:w-24 sm:h-24 object-cover rounded-lg mb-4 sm:mb-0 sm:mr-4 sm:float-left"
                            />
                          )}
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {item.description}
                          </p>
                          <p className="text-2xl font-bold text-orange-600">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        
                        <button
                          onClick={() => handleAddItem(item)}
                          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors self-start sm:self-center"
                        >
                          <Plus className="h-5 w-5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;